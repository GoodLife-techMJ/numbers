// 說書：一節接一節念下去，念到哪個字句，畫面就跟著動
import { S, say } from './story.js';
import { play } from './audio.js';

// 天上的光：耶和華說話的時候會亮起來。camp.js 的 heavenly() 會把光交給這裡
const heaven = { light: null };
export const listenTo = light => { heaven.light = light; };
const DIVINE = /耶和華(曉諭|對|吩咐|說|將話|在附近)|　神(對|臨到|迎見)/;

// 鑰匙是「節數＋字句」，例如 '15七盞燈'；只寫節數就是這一節的開頭
function cuesFor(verse, phrases, cues) {
  const text = phrases.join(''), hooks = {}, starts = []; let total = 0;
  for (const phrase of phrases) { starts.push(total); total += phrase.length; }
  const attach = (index, action) => { const earlier = hooks[index]; hooks[index] = earlier ? () => { earlier(); return action(); } : action; };
  if (heaven.light && DIVINE.test(text)) { const at = text.search(DIVINE), index = starts.findLastIndex(start => start <= at); attach(index, () => { heaven.light.pulse(); }); }
  for (const [key, action] of Object.entries(cues)) {
    const [, number, words] = /^(\d+)(.*)$/s.exec(key); if (+number !== verse) continue;
    const at = words ? text.indexOf(words) : 0; if (at < 0) { console.error(`第 ${S.ch.num} 章 ${verse} 節找不到「${words}」`); continue; }
    attach(starts.findLastIndex(start => start <= at), action);
  }
  return hooks;
}

// tell(從第幾節, 到第幾節, { '3字句': () => 動作 }, { hold: 每節念完停多久, last: 最後一節停多久 })
export async function tell(from, to = from, cues = {}, { hold = 0.5, last = 1.3 } = {}) {
  for (const key of Object.keys(cues)) { const number = parseInt(key, 10); if (number < from || number > to) console.error(`第 ${S.ch.num} 章：${key} 不在 ${from}–${to} 節`); }
  for (let verse = from; verse <= to; verse++) {
    const source = S.ch.verses[verse - 1]; if (!source) continue; // 合節
    await say(verse, { hold: verse === to ? last : hold, hooks: cuesFor(verse, source.split('|'), cues) });
  }
}
export const chime = () => play('chime');
