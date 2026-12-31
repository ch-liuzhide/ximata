import game from 'virtual:ximata'
import {WebGame} from '../platform/web-game'
import {WebBridge} from '../platform/web'

const bridge=new WebBridge()
const player=new WebGame(game,bridge)
void player.start()
