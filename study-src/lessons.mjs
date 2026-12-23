import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.window={};
require('../data/poems.js');
require('../data/pinyin.js');
require('../copybook/data_words.js');
export const site='yuwen',subject='语文',basePages=['/','/copybook/'];
const {poems,pinyin}=window.CHINESE_DATA;
const units=window.COPYBOOK_WORDS.filter(u=>u.grade===2 && u.term===1);
const forms=[
  '“眼”和“睛”都有目字旁。写好左侧的目，再看右边是艮还是青。',
  '“园”先写外框的竖和横折，写完里面的元，最后用横封口。',
  '“柱”和“杆”都有木字旁，写在左边的木要把最后一捺改成点。',
  '“山”先写中间的竖，再写竖折，最后写右边的竖。中竖略高。',
  '“渴”用三点水。把“口渴想喝水”写一遍，对比渴和喝的偏旁。',
  '“担”左边是提手旁，右边的旦要留出位置写最后一横。',
  '“忙”左边是竖心旁。先写两点再写竖，左边窄，右边宽。',
  '“纸”的右边是氏，末尾不要多写一点。比较纸、低两个字的右边。'
];
const sounds=[
  ['initials','23 个声母与平翘舌辨读','先分清是否送气，再听舌尖的位置。读 b、p 时把手心放在嘴前，读 p 时能感到更明显的气流。',[['声母',pinyin.initials]],'“早”和“找”哪个是翘舌音？','找读 zhǎo，声母是 zh。早读 zǎo，声母是 z。'],
  ['finals','24 个韵母与四声练习','把 an 和 ang 放在一起读。读 an 收尾时舌尖靠近上齿龈，读 ang 时舌根抬起。再对读“山、商”。',pinyin.finalsGroups.map(g=>[g.name,g.items]),'“心”和“星”怎样区分？','心 xīn 是前鼻音，星 xīng 是后鼻音。试用“心里的星星”连起来读。'],
  ['whole','16 个整体认读音节','把 zhi、chi、shi、ri 和 zi、ci、si 分两组直接认读，再找出以 y 开头的音节。',[['整体认读',pinyin.wholeSyllables]],'“月”和“叶”分别对应哪个整体认读音节？','月 yuè 对应 yue，叶 yè 对应 ye。注意 yue 中的 u 表示 ü。']
];
export function lessons({esc:e,audio,reveal}){
  const pages=[];
  const say=(s,label)=>audio(s,label,'zh-CN');
  for(const p of poems){
    if(p.id==='p101') p.theme='先听鹅的叫声，再观察曲项、浮水和拨水三个动作。白毛与绿水、红掌与清波相互映衬。';
    if(p.id==='p12') p.lines[2].pinyin='qiān mó wàn jī hái jiān jìng，';
    const text=p.lines.map(l=>l.text).join('');
    const hint=p.lines.map((l,i)=>i===p.blankLineIndex?'______':l.text).join('');
    pages.push({group:'古诗',slug:'poem/'+p.id,title:'《'+p.title+'》'+p.author+' · 拼音朗读与背诵',
      desc:p.dynasty+' · '+p.author+'《'+p.title+'》。'+p.theme,
      body:`<section><h2>跟读原诗</h2>${say(text,'朗读全诗')} <button data-hide>遮住原文</button>
      ${p.lines.map(l=>`<p class="verse"><small>${e(l.pinyin)}</small><span>${e(l.text)}</span></p>`).join('')}
      </section><section><h2>字词注释</h2><p>${e(p.notes)}</p>
      <h2>补出缺少的诗句</h2><p>${e(hint)}</p>${reveal('核对诗句',p.blankAnswer)}${reveal('再读一遍，注意什么？',p.examPoint)}</section>`});
  }
  for(const [id,title,desc,groups,q,a] of sounds){
    pages.push({group:'拼音',slug:'pinyin/'+id,title,desc,
      body:groups.map(([name,items])=>`<section><h2>${e(name)}</h2><div class="tiles">${items.map(i=>`<div class="tile"><b>${e(i.s)} · ${e(i.hint)}</b> ${say(i.speak,'听提示')}${i.tones?'<p>'+e(i.tones)+'</p>':''}</div>`).join('')}</div></section>`).join('')+
      `<section><h2>辨音挑战</h2><p>${e(q)}</p>${reveal('看解析',a)}<p>点读播放的是记忆提示，提示字含有声调，不能当作单独声母的读音。</p></section>`});
  }
  for(const u of units){
    const name='二年级上册语文第'+u.unit+'单元';
    const list=[...new Set(u.items.map(i=>i.word))];
    const practice=list.filter(w=>w.length===2).slice(0,8);
    const dict='/learn/dictation/'+u.id+'/',sheet='/learn/copybook/'+u.id+'/';
    pages.push({group:'听写',slug:'dictation/'+u.id,title:name+'词语听写',
      desc:u.groupName+'。本组共 '+list.length+' 个词语，包含'+list.slice(0,3).join('、')+'等。每次听写五个，再展开答案订正。',
      body:`<section><h2>逐词听写</h2><p>准备纸笔，点按序号旁的听写按钮。每个词可以重复播放，写完后再点“核对”。</p>
      ${list.map((w,i)=>`<div class="line"><b>第 ${i+1} 题</b>${say(w,'听写')} ${reveal('核对',w)}</div>`).join('')}</section>
      <section><h2>订正词表</h2><p>${list.map(e).join('　')}</p><a href="${sheet}">打印本单元双字词练习纸</a></section>`});
    pages.push({group:'字帖',slug:'copybook/'+u.id,title:name+'双字词描红字帖',
      desc:forms[u.unit-1],body:`<section><h2>读词、描红、独立书写</h2>
      <p class="no-print">先观察第一组范字，再描一遍浅色字，最后在空格中默写两遍。</p>
      <button data-print>打印 A4 字帖</button>
      ${practice.map(w=>`<div class="sheet"><div class="grid">${[...w,...w,'','','',''].map((c,i)=>`<span class="${i===2||i===3?'trace':''}">${e(c)}</span>`).join('')}</div></div>`).join('')}
      </section><section class="no-print"><h2>检查书写</h2><p>对照范字，圈出部件位置或笔画有误的字，再回到听写中复测。</p>
      <a href="${dict}">本单元完整听写</a> · <a href="/copybook/">进入同步习字帖工具</a></section>`});
  }
  return pages;
}
