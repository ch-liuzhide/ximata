"""Regression tests for the editorial sources. Mutations stay in memory."""
import contextlib
import io
from pathlib import Path
import unittest
from unittest.mock import patch

import build
import outline


class Rehearsal(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.cards = build.inventory()
        cls.ledger = (build.PLANS / '12-route-rehearsal.md').read_text(encoding='utf-8')

    def test_samples_and_broadcast_cut(self):
        build.check_staging(self.cards)
        build.calendars(self.cards, self.ledger)
        wait, sale, special = build.read_scenes(self.ledger)
        for sample in (wait, sale, special):
            early = [s for s in sample if s['day'] <= 14]
            self.assertEqual((early[-1]['slot'], sum(s['mins'] for s in early)), ('夜晚', 110))
        for sample in (wait, sale):
            self.assertEqual(sum(s['mins'] for s in sample), 240)
        self.assertEqual(sum(s['mins'] for s in special if s['num'].startswith('C')), 35)

    def test_budget_at_route_split(self):
        wait, sale, special = build.read_scenes(self.ledger)
        for name, sample, last in [('wait', wait, 87), ('sale', sale, 87), ('exclusive', special, 35)]:
            with self.subTest(route=name):
                before = [s for s in sample if s['day'] < 21 or
                          (s['day'] == 21 and s['slot'] != '夜晚')]
                self.assertEqual(len(before), 34)
                self.assertEqual(sum(s['mins'] for s in before), 153)
                self.assertEqual(sum(s['mins'] for s in sample[len(before):]), last)

    def test_printed_private_sample_matches_character_calendar(self):
        calendar = outline.days(outline.main, 1)
        rows = outline.arcs()['沈浔']['rows']
        for day in outline.PRIVATE:
            with self.subTest(day=day):
                row = rows[day]
                friend = '未交往则' + row['friend'] if row['friend'] else ''
                self.assertEqual(calendar[day]['sections']['两人'],
                                 row['story'] + row['branch'] + friend + ' ' + row['keys'])

    def test_broken_calendar(self):
        for source, replacement in [
            ('| 03 夜 | 6 |', '| 03 路 | 6 |'),
            ('| 01 夜 | 6 |', '| 01 夜 | 7 |'),
            ('B15 M16', 'M16'),
            ('B16 B17', 'B17 B16'),
            ('B23 | B15', 'B17 | B15'),
            ('B01 P11 B02', 'B01 P11 B02 H21'),
            ('| 克劳迪娅 | 假落款', '| 窦暖 | 假落款'),
            ('旧答谢词响起。', '林砚舟替六人捎话。'),
            ('旧答谢词响起。', 'Doubao 实时打来电话。'),
            ('| C2 | 22 夜', '| C2 | 22 早'),
            ('B03 | 克劳迪娅 | 只读答谢词', 'B03 | 克劳迪娅 | 纸稿'),
            ('R19 M16 |', 'R19 M16 P11 |'),
            ('M18 E07 |', 'M18 E07 E08 |'),
            ('M18 E08 |', 'M18 E08 E07 |'),
            ('E05 M18 E06', 'E05 E06 M18'),
            ('E05 M18 E06', 'E05 M18 E07'),
        ]:
            with self.subTest(source=source, replacement=replacement):
                self.assertIn(source, self.ledger)
                with self.assertRaises(AssertionError):
                    build.calendars(self.cards, self.ledger.replace(source, replacement, 1))

    def test_swapping_two_unique_scenes_fails(self):
        changed = self.ledger.replace('B03 | 克劳迪娅', 'TMP | 克劳迪娅').replace(
            'B11 | 克劳迪娅', 'B03 | 克劳迪娅').replace('TMP | 克劳迪娅', 'B11 | 克劳迪娅')
        with self.assertRaises(AssertionError):
            build.calendars(self.cards, changed)

    def test_heroine_actions(self):
        self.assertIn('Grok', self.cards['D10']['people'])
        self.assertEqual(set(self.cards['N05']['people']), {'Huang', *build.CAST})
        self.assertEqual(set(self.cards['B01']['people']), {'Huang','Claude'})
        actions=outline.together()
        self.assertEqual(len(actions), 7)
        for day in range(16,21):
            self.assertEqual(len({row[day] for row in actions.values()}), 7)

    def test_broken_link_in_main_calendar(self):
        self.assertGreater(build.check_links(self.cards), 0)
        read = Path.read_text
        def inject(path, *args, **kwargs):
            text = read(path, *args, **kwargs)
            if path.name == '15-month-outline.md':
                text += '\n[故意破坏](./14-scene-coverage.md#missing-take)\n'
            return text
        with patch.object(Path, 'read_text', inject):
            with self.assertRaisesRegex(AssertionError, 'missing-take'):
                build.check_links(self.cards)

    def test_markdown_line_links(self):
        page = build.PLANS / '15-month-outline.md'
        with patch.object(build, 'local_sources', return_value=[page]):
            for target in ('L1', 'L0', 'L2', 'L1extra'):
                text = f'[证据](#{target})\n'
                with self.subTest(target=target), patch.object(Path, 'read_text', return_value=text):
                    if target == 'L1':
                        self.assertEqual(build.check_links(self.cards), 1)
                    else:
                        with self.assertRaisesRegex(AssertionError, target):
                            build.check_links(self.cards)

    def test_no_fresh_messages(self):
        outline.check_isolation('第 743 条是豆包抢答晚饭的只读录音。六人无法传话。')
        for sentence in ('窦暖实时打来电话。', '林砚舟替六人捎话。', '克劳迪娅 转交了 Grok 的消息。',
                         '第 743 条旧录音回放时，白龙实时回复。', '小鲸鱼的录音回放。'):
            with self.subTest(sentence=sentence), self.assertRaises(AssertionError):
                outline.check_isolation(sentence)

    def test_prose_and_card_bypass(self):
        with contextlib.redirect_stdout(io.StringIO()):
            outline.assemble()
        for doc, token, change in [('main', '**独占分支** ', 'Claude 替六人代传。'),
                                   ('alternate', '**早上** ', '豆包实时给你打来电话。'),
                                   ('alternate', '**早上** ', '久别重逢（H21）。')]:
            text = getattr(outline, doc)
            self.assertIn(token, text)
            with self.subTest(doc=doc, change=change), patch.object(outline, doc, text.replace(token, token+change, 1)):
                with self.assertRaises(AssertionError):
                    outline.assemble()

    def test_active_sources(self):
        project = build.PLANS.parents[1]
        for folder in ('design', 'prompts'):
            for path in (project/'docs'/folder).rglob('*.md'):
                self.assertNotRegex(
                    path.read_text(encoding='utf-8'),
                    r'LoRA Soul Seed|worldview\.md \(v2\.0\)|阳光咖啡馆|第七区合租公寓|唯一开机默认主助手|九万张|离线开源救援带宽|万卡离线|星港后台半夜|UPS 搬',
                    str(path))
        with contextlib.redirect_stdout(io.StringIO()):
            outline.assemble()
        routes = build.calendars(self.cards, self.ledger)
        self.assertFalse(set().union(*routes) - outline.mentioned)
        self.assertFalse((project/'docs/design/episodes').exists())

    def test_opening_requires_each_actor_once(self):
        for old, new in [('【窦暖／', '【双星绫／'), ('【苏千问／', '【')]:
            self.assertIn(old, outline.main)
            with self.subTest(replacement=new), self.assertRaises(AssertionError):
                outline.days(outline.main.replace(old, new, 1), 1)

    def test_opening_is_text_only(self):
        with patch.object(Path, 'read_bytes', side_effect=AssertionError('首夜分镜不能读取素材')):
            clip = outline.days(outline.main, 1)[1]['clips']['all']
        self.assertEqual(set(clip), {'title', 'place', 'who', 'shots', 'locations', 'actors'})
        for field in ('shots', 'locations', 'actors'):
            self.assertEqual(len(clip[field]), 7)
            for text in clip[field]:
                self.assertNotRegex(text, r'data:image|assets/|!\[|<img ')

    def test_romance_windows(self):
        for person, arc in outline.arcs().items():
            self.assertTrue(all(arc['rows'][d]['friend'] for d in range(24, 31)), person)
            self.assertEqual([n for n, row in arc['rows'].items() if '· 确认' in row['keys']], [arc['confirm']])
        self.assertEqual(outline.BROADCAST, (2, 9, 14))


if __name__ == '__main__':
    unittest.main()
