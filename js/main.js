const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

document.body.classList.add('loading');
const preloader = $('#preloader');
const loadNumber = $('#load-number');
let loadCount = 0;
const loadTimer = setInterval(() => {
  loadCount = Math.min(100, loadCount + Math.floor(Math.random()*13)+7);
  loadNumber.textContent = String(loadCount).padStart(2,'0');
  if(loadCount >= 100) clearInterval(loadTimer);
}, 90);
window.addEventListener('load', () => setTimeout(() => {
  preloader.classList.add('done');
  document.body.classList.remove('loading');
  setTimeout(() => preloader.remove(), 800);
  animateIntro();
}, 1450));

$('#year').textContent = new Date().getFullYear();

const themeToggle = $('#themeToggle'); 
const savedTheme = localStorage.getItem('yk-theme');
if(savedTheme) document.documentElement.dataset.theme = savedTheme;
updateThemeIcon();
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('yk-theme', next);
  updateThemeIcon();
});
function updateThemeIcon(){ $('.theme-icon').textContent = document.documentElement.dataset.theme === 'dark' ? '☼' : '☾'; }

const menuToggle = $('#menuToggle'), navLinks = $('#navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
$$('.nav-link').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false');
}));

const roles = ['digital experiences','thoughtful interfaces','full stack solutions','ideas into reality'];
let roleIndex = 0, charIndex = 0, deleting = false;
const typed = $('#typedRole');
function typeLoop(){
  const word = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  typed.textContent = word.slice(0, charIndex);
  let delay = deleting ? 42 : 75;
  if(!deleting && charIndex === word.length){deleting=true;delay=1250;}
  else if(deleting && charIndex === 0){deleting=false;roleIndex=(roleIndex+1)%roles.length;delay=280;}
  setTimeout(typeLoop,delay);
}
setTimeout(typeLoop,700);

const progress = $('#scrollProgress');
function updateScroll(){
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? (scrollY/max)*100 : 0}%`;
}
window.addEventListener('scroll', updateScroll, {passive:true}); updateScroll();

const cursorGlow = $('#cursorGlow');
if(matchMedia('(pointer:fine)').matches){
  window.addEventListener('mousemove', e => {
    cursorGlow.style.left = `${e.clientX}px`; cursorGlow.style.top = `${e.clientY}px`; cursorGlow.style.opacity = '.9';
  });
  document.addEventListener('mouseleave',()=>cursorGlow.style.opacity='0');
}

const heroVisual = $('#heroVisual');
if(heroVisual && matchMedia('(pointer:fine)').matches){
  heroVisual.addEventListener('mousemove', e => {
    const r = heroVisual.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    heroVisual.style.transform = `rotateY(${x*7}deg) rotateX(${-y*7}deg)`;
  });
  heroVisual.addEventListener('mouseleave',()=>heroVisual.style.transform='');
}

const projectData = [
  {title:'Analytics Dashboard',description:'A clean dashboard concept for making complex information easier to understand. Replace this description with the problem, your approach, and the outcome of your real project.',tags:['HTML','CSS','JavaScript']},
  {title:'Minimal Storefront',description:'A product-first shopping experience concept with a clear visual hierarchy. Add your real features, screenshots, and live demo when available.',tags:['Responsive UI','JavaScript']},
  {title:'Weather Interface',description:'A calm, responsive weather interface concept. Connect a real weather API and describe your implementation here when the project is ready.',tags:['CSS','API','UI Design']}
];
const modal = $('#projectModal');
function openProject(index){
  const p = projectData[index]; if(!p) return;
  $('#modalIndex').textContent = `PROJECT / 0${index+1}`;
  $('#modalTitle').textContent = p.title;
  $('#modalDescription').textContent = p.description;
  $('#modalTags').innerHTML = p.tags.map(t=>`<span>${t}</span>`).join('');
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
  $('#modalClose').focus();
}
function closeProject(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
$$('[data-open]').forEach(btn=>btn.addEventListener('click',()=>openProject(Number(btn.dataset.open))));
$('#modalClose').addEventListener('click',closeProject);
modal.addEventListener('click',e=>{if(e.target===modal)closeProject();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeProject();});

const sections = $$('main section[id]');
const navItems = $$('.nav-link');
if('IntersectionObserver' in window){
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) navItems.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${entry.target.id}`));
    });
  },{rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(s=>observer.observe(s));
}

function animateIntro(){
  if(!window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.from('.hero-copy > *',{y:22,opacity:0,duration:.8,stagger:.1,ease:'power3.out'});
  gsap.from('.hero-visual > *',{opacity:0,scale:.85,duration:1.1,stagger:.07,ease:'power2.out'});
  gsap.registerPlugin(ScrollTrigger);
  $$('.section-heading,.glass-card,.project-card,.timeline-item,.contact-panel').forEach(el=>{
    gsap.from(el,{y:28,opacity:0,duration:.75,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });
  gsap.to('.planet-main',{y:-12,rotation:5,duration:4,ease:'sine.inOut',repeat:-1,yoyo:true});
  gsap.to('.orbit-a',{rotation:10,duration:16,ease:'none',repeat:-1,yoyo:true});
}
