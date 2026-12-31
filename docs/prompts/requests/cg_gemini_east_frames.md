# cg_gemini_east_frames · 东湾九张 · 眼镜旁的草帽

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 东湾相片组（east_album） · 认领时间 2026-12-30 23:22 +08:00
- 来源 1.2.5-month · c02_n098、c02_n098_zoom、c02_n099 至 c02_n101_tenth。在天桥上，双星绫把手机横到男主眼前。保留街景，只在手机照片里出现。出发前和其他相册不出现。
- 画面 一副相同细框眼镜倚在带丝带的度假草帽上。一侧镜片以云海为主，藏一小块男主灰 T 和黑色翘发。不能画成墨镜或多一副。 横向单张，清晰角色或含男主的局部反光必须到放大后可辨。双星绫本人在相机后，九张都没有她。
- 复用 核对[男主立绘与镜头](../web-player.md)、[东湾海滩](../../../assets/backgrounds/bg_east_bay_beach.jpg)和[剧本分场](../scenes.json)。已查相册与街景，都没有这组海滩手机相片。
- 目标 高 · 独立 1920 × 1080 · assets/cg/cg_gemini_east_frames.{jpg,webp}
- 验收要求 同一件浅灰短袖，黑发短翘毛，偏瘦健康的成年普通人，无眼镜，整张脸不出现。手脚和道具要自然。无文字、无编号、无框、无商标。与另外八张构图有别。缩图一眼看出前两张的动作，其他要容得下观察。
- 交付 [JPG](../../../assets/cg/cg_gemini_east_frames.jpg) · [WebP](../../../assets/cg/cg_gemini_east_frames.webp) · [分镜与提示词](../web-east-album.md#frames)。内置 imagegen 独立原画存于 `.raw_assets/web-cg/cg_gemini_east_frames.png`，经 `node tools/web/plates.mjs` 从同一原画导出，两格式均已解码核对 1920 × 1080、RGB 三通道。
- 自检 比对原画与 320 × 180 的 WebP 缩图。橙花和深色缎带在左，一副细框透明眼镜折放在帽檐上。右镜片外沿 x83%、y61% 处映进灰衣、耳廓和翘发。第三张参考用 `claude_swim_v1`。 画内无字、无框、无拍照者。手机边框和翻页控件另由游戏层绘制。
- 复核 主对话（`/root`） · 2026-12-30 · **通过**。JPG、WebP 均解码为 1920 × 1080 RGB。草帽上右镜片外沿的背影与分镜一致，人物、江滩和夕阳接续前三张。
- 接入 1.2.5-month · 东湾九宫格的第 6 张。`c02_n098` 至 `c02_n101_tenth` 共 8 拍，含三条答复。`c02_n101_later` 收回手机。Chrome 实测放大、翻页、返回和作答。
- 变更 —
