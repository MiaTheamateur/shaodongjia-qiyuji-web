// This small classic script runs before the media bundle, so loading stays intentional.
(function(){
 // Compact reading controls are shared by phones and the desktop preview.
 // Rotate only portable devices. The landscape preview URL keeps the book upright.
 var agent=navigator.userAgent;
 var phoneOrTablet=/Android|iPhone|iPad|iPod/i.test(agent)
   || (navigator.userAgentData&&navigator.userAgentData.mobile)
   || (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 var rotatePortrait=Boolean(phoneOrTablet)&&new URLSearchParams(location.search).get('view')!=='landscape';
 var box=document.getElementById('mobile-loading'),begin=document.getElementById('mobile-begin'),prompt=document.getElementById('mobile-rotate-copy'),ready=false,finished=false;
 document.body.dataset.mobile='true';box.hidden=false;
 box.querySelector('.rotate-cue').hidden=!rotatePortrait;prompt.hidden=!rotatePortrait;
 function finish(){if(finished)return;finished=true;box.hidden=true;document.body.dataset.bookLoading='false';}
 function sync(){
  var portrait=rotatePortrait&&innerHeight>innerWidth;box.dataset.portrait=String(portrait);
  prompt.textContent=portrait?'请旋转手机，横屏翻阅':'横屏已就绪，江湖即将展开';
  if(ready&&!portrait)finish();
 }
 begin.addEventListener('click',function(){if(!ready)return;finish();window.dispatchEvent(new Event('bookstart'));});
 window.addEventListener('resize',sync);
 window.__bookMobileBoot={
  rotatePortrait:rotatePortrait,
  ready:function(){if(ready)return;ready=true;begin.hidden=false;document.getElementById('mobile-loading-title').textContent='周年之书已展开';sync();},
  get loading(){return !finished;},
  getState:function(){return{mobile:rotatePortrait,ready:ready,finished:finished,portrait:rotatePortrait&&innerHeight>innerWidth};}
 };
 sync();
})();
