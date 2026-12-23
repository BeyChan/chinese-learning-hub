// One GA4 stream per host. No Google requests before adult opt-in.
// Cloudflare Web Analytics is managed at the zone, not injected here.
(() => {
  'use strict';
  const host = location.hostname;
  const id = 'G-MCGCVFQL1E';
  if (location.origin !== 'https://yuwen.beycloud.top' || self !== top || window.beiyunMetrics) return;
  window.beiyunMetrics = true;
  const key = 'beiyun-optional-stats-v1';
  const disabled = 'ga-disable-' + id;
  const privacy = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const path = location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
  const publicPage = /^\/(?:words|grammar|copybook\/|learn\/(?:[a-z0-9-]+\/[a-z0-9-]+\/)?)?$/.test(path);
  let active = false;
  const granted = () => {
    try { return !privacy && sessionStorage.getItem(key) === 'yes'; }
    catch { return false; }
  };
  const start = () => {
    if (!publicPage || active || !granted()) return;
    if (window.dataLayer) { window[disabled]=false; active=true; return; }
    active = true;
    window[disabled] = false;
    window.dataLayer = [];
    function tag(){ window.dataLayer.push(arguments); }
    tag('consent', 'default', {analytics_storage:'granted',ad_storage:'denied',
      ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    tag('config',id,{
      allow_google_signals:false,allow_ad_personalization_signals:false,
      cookie_domain:'none', cookie_expires:0, cookie_update:false,
      page_location:location.origin+path,page_title:host+path,
      page_referrer:'',send_page_view:true
    });
    const script = document.createElement('script');
    script.async=true;
    script.referrerPolicy='no-referrer';
    script.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(script);
  };
  const stop = () => {
    window[disabled] = true;
    active = false;
    try { sessionStorage.removeItem(key); } catch {}
    for(const field of document.cookie.split(';')){
      const name=field.trim().split('=')[0];
      if(name==='_ga'||name==='_ga_'+id.slice(2)) document.cookie=name+'=; Path=/; Max-Age=0; Secure';
    }
  };
  const panel=document.createElement('dialog');
  panel.className='no-print';
  panel.setAttribute('aria-label','访问统计设置');
  panel.style.cssText='margin:auto;padding:22px;width:min(92vw,430px);max-height:85dvh;overflow:auto;border:0;border-radius:16px;background:white;color:#183242;text-align:left;font:15px/1.65 system-ui;box-shadow:0 14px 60px #11223340';
  panel.innerHTML='<strong>访问统计设置</strong><p>本站使用 Cloudflare Web Analytics 汇总访问量和加载性能。可选的 Google Analytics 仅供家长或成年访客开启，通过会话 Cookie 统计公开页面的浏览与停留，Google 会处理设备与网络信息。本站不向 GA 发送姓名、答题内容、查询参数或学习档案，不启用广告功能。</p><p>仅本标签页本次访问生效。交给孩子前请关闭统计。不同意也能正常学习。可随时从“统计设置”撤回。</p><p><a href="https://policies.google.com/privacy?hl=zh-CN" target="_blank" rel="noopener noreferrer">Google 隐私政策</a> · <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare 隐私政策</a></p><p role="status"></p><button type="button">关闭统计</button> <button type="button">我是成年人，同意开启</button> <button type="button">返回</button>';
  document.body.append(panel);
  const [no,yes,back]=panel.querySelectorAll('button');
  for(const b of [no,yes,back]) b.style.cssText='font:inherit;background:#ebf1f9;color:#143c63;border:0;border-radius:8px;padding:10px;cursor:pointer;margin:3px 0;min-height:44px';
  const status=panel.querySelector('[role=status]');
  yes.disabled=privacy;
  if(privacy) yes.hidden=true;
  yes.onclick=()=>{
    try{sessionStorage.setItem(key,'yes');}catch{status.textContent='浏览器禁用了会话存储，统计保持关闭。';return;}
    start();panel.close();
  };
  no.onclick=()=>{stop();panel.close();};
  back.onclick=()=>panel.close();
  document.addEventListener('click',e=>{
    if(!e.target.closest('[data-metrics]'))return;
    status.textContent=privacy?'浏览器已请求不跟踪，GA 保持关闭。':granted()?'GA 已开启，仅限公开页面。':'GA 当前关闭。';
    panel.showModal();
  });
  window.addEventListener('pageshow',e=>{if(e.persisted&&!granted())stop();});
  start();
})();
