document.addEventListener('click',event=>{
  const b=event.target.closest('button');
  if(!b) return;
  if(b.dataset.say){
    if(!window.speechSynthesis){ b.textContent='设备不支持朗读'; return; }
    const speech=new SpeechSynthesisUtterance(b.dataset.say);
    speech.lang=b.dataset.lang;
    speech.rate=.86;
    speech.onerror=e=>{if(!['interrupted','canceled'].includes(e.error)) b.textContent='请检查系统语音';};
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
  }
  if(b.hasAttribute('data-answer')){
    const correct=b.dataset.answer==='true';
    b.parentElement.querySelector('output').textContent=correct?'答对了！再说说你的理由。':'再试一次，或展开下方解析。';
  }
  if(b.hasAttribute('data-print')) window.print();
  if(b.hasAttribute('data-hide')){
    const hidden=document.body.classList.toggle('hidden');
    b.textContent=hidden?'显示原文':'遮住原文';
  }
});
