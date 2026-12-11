// This small classic script runs before the media bundle, so loading stays intentional.
(function(){
 // Compact reading controls are shared by phones and the desktop preview.
 // Rotate only portable devices. The landscape preview URL keeps the book upright.
 var agent=navigator.userAgent;
 var phoneOrTablet=/Android|iPhone|iPad|iPod/i.test(agent)
   || (navigator.userAgentData&&navigator.userAgentData.mobile)
   || (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 var rotatePortrait=Boolean(phoneOrTablet)&&new URLSearchParams(location.search).get('view')!=='landscape';
 var box=document.getElementById('mobile-loading'),begin=document.getElementById('mobile-begin'),prompt=document.getElementById('mobile-rotate-copy');
 var title=document.getElementById('mobile-loading-title'),cue=box.querySelector('.rotate-cue'),breath=box.querySelector('.mobile-loading-breath');
 var ready=false,finished=false,slow=false,failure=null,sceneLoading=false,renderingLost=false;
 document.body.dataset.mobile='true';box.hidden=false;
 var slowTimer=setTimeout(function(){if(!ready&&!failure){slow=true;sync();}},18000);
 function finish(){if(finished)return;finished=true;clearTimeout(slowTimer);box.hidden=true;document.body.dataset.bookLoading='false';}
 function fail(message){if(ready||finished||failure)return;failure=message;clearTimeout(slowTimer);sync();}
 function sync(){
  var problem=failure||(renderingLost?'3D 画面已中断，可以等待恢复或重新加载。':null);
  var portrait=rotatePortrait&&innerHeight>innerWidth,retry=Boolean(problem)||(!ready&&slow);
  box.dataset.portrait=String(portrait);
  cue.hidden=!rotatePortrait||Boolean(problem);
  breath.hidden=ready||Boolean(problem);
  title.textContent=failure?'暂时无法打开立体书':renderingLost?'立体书暂时无法显示':ready?'周年之书已展开':'周年之书正在展开';
  prompt.hidden=!rotatePortrait&&!retry;
  prompt.textContent=problem||(retry?(sceneLoading?'插画和场景仍在加载，可以继续等待。':'开场程序仍在加载，可以继续等待。'):(portrait?'请旋转手机，横屏翻阅':'横屏已就绪，江湖即将展开'));
  begin.textContent=retry?'重新加载':'开始翻阅';
  begin.hidden=!retry&&!ready;
  if(ready&&!portrait&&!problem)finish();
 }
 begin.addEventListener('click',function(){
  if(failure||renderingLost||(!ready&&slow)){location.reload();return;}
  if(ready){finish();window.dispatchEvent(new Event('bookstart'));}
 });
 window.addEventListener('resize',sync);
 window.addEventListener('error',function(event){
  if(event.target&&event.target.id==='book-app-script')fail('网页资源未能加载，请重新打开。');
  else if(event.error)fail('立体书启动时遇到问题，请重新打开。');
 },true);
 window.__bookMobileBoot={
  rotatePortrait:rotatePortrait,
  loadingScene:function(){sceneLoading=true;},
  fail:fail,
  renderingLost:function(){
   renderingLost=true;box.hidden=false;document.body.dataset.bookLoading='true';sync();
  },
  renderingRestored:function(){
   renderingLost=false;
   if(finished){box.hidden=true;document.body.dataset.bookLoading='false';}
   else sync();
  },
  ready:function(){if(ready||failure)return;ready=true;clearTimeout(slowTimer);sync();},
  get loading(){return !finished||renderingLost;},
  getState:function(){return{mobile:rotatePortrait,ready:ready,finished:finished,portrait:rotatePortrait&&innerHeight>innerWidth};}
 };
 sync();
})();
