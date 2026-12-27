const header = document.getElementById('site-header');
const footer = document.getElementById('site-footer');
const page = location.pathname.split('/').pop() || 'index.html';
const navItems = [['Home','index.html'],['About','about.html'],['Solutions','solutions.html'],['Leadership','leadership.html']];
if(header){
  header.innerHTML = `<header class="site-header"><div class="container nav-wrap">
    <a class="brand" href="index.html" aria-label="JUAI home"><span class="brand-mark">J</span><span>JUAI<small>COOPERATION</small></span></a>
    <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">☰</button>
    <nav class="nav-links" aria-label="Main navigation">
      ${navItems.map(([label,url])=>`<a href="${url}" class="${page===url?'active':''}">${label}</a>`).join('')}
      <a href="contact.html" class="nav-cta ${page==='contact.html'?'active':''}">Let's talk ↗</a>
    </nav></div></header>`;
  const toggle=header.querySelector('.menu-toggle'), nav=header.querySelector('.nav-links');
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));
}
if(footer){
  footer.innerHTML=`<footer class="site-footer"><div class="container"><div class="footer-top">
    <div class="footer-brand"><a class="brand" href="index.html"><span class="brand-mark">J</span><span>JUAI<small>COOPERATION</small></span></a><p>Technology for what comes next. Building useful software, enabling innovation and transforming human endeavour.</p></div>
    <div class="footer-col"><strong>EXPLORE</strong><a href="about.html">About JUAI</a><a href="solutions.html">Our solutions</a><a href="leadership.html">Leadership</a><a href="contact.html">Contact</a></div>
    <div class="footer-col"><strong>CAPABILITIES</strong><a href="solutions.html#software">Software engineering</a><a href="solutions.html#innovation">Innovation & research</a><a href="solutions.html#transformation">Digital transformation</a><a href="solutions.html#impact">Human impact</a></div>
    <div class="footer-col"><strong>OUR PRINCIPLE</strong><a href="about.html">Think boldly.</a><a href="about.html">Build responsibly.</a><a href="about.html">Move humanity forward.</a></div>
    </div><div class="footer-bottom"><span>© <span id="year"></span> JUAI Cooperation. All rights reserved.</span><span>PEOPLE · PROJECTS · PROGRESS</span><a class="back-top" href="#">BACK TO TOP ↑</a></div></div></footer>`;
  document.getElementById('year').textContent=new Date().getFullYear();
}
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const form=document.getElementById('contactForm');
if(form){
 form.addEventListener('submit',e=>{
  e.preventDefault();
  if(!form.reportValidity())return;
  const data=new FormData(form),name=data.get('name'),email=data.get('email'),topic=data.get('topic'),message=data.get('message');
  const subject=encodeURIComponent(`JUAI enquiry: ${topic}`);
  const body=encodeURIComponent(`Hello JUAI,\n\n${message}\n\nRegards,\n${name}\n${email}`);
  document.getElementById('formStatus').textContent='Your email app should open with your message ready. Add the official JUAI email address before sending.';
  window.location.href=`mailto:hello@juai.com?subject=${subject}&body=${body}`;
 });
}
