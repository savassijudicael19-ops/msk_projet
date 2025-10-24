export default `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Msk</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
  <!-- 
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  -->
  

<link rel="stylesheet" href="styles-6RVIR5US.css"></head>
<body><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script>
  <app-root></app-root>
<script src="main-E7577NSC.js" type="module"></script></body>

<script>
    const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.scroll-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 70; // ajuster selon header
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('text-emerald-600', 'font-bold');
    if (link.getAttribute('href') === \`#\${current}\`) {
      link.classList.add('text-emerald-600', 'font-bold');
    }
  });
});

</script>

</html>
`;