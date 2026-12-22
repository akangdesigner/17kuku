// 流量統計：填上 GA4 的評估 ID 才會啟用
const GA_ID = '';
if (GA_ID && location.hostname === '17kuku.aiqkangber.com') {
  const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.append(s);
  window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date()); gtag('config', GA_ID);
}
