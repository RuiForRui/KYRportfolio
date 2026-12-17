const header=document.querySelector('header'),host=document.getElementById('hero-video'),motionButton=document.getElementById('motion-toggle');
function setHeader(){header.classList.toggle('scrolled',window.scrollY>40)}window.addEventListener('scroll',setHeader,{passive:true});setHeader();
const poster=document.getElementById('hero-poster');
const filmId=poster.src.split('/vi/')[1].split('/')[0];
const hdPoster=new Image();
hdPoster.onload=()=>{if(hdPoster.naturalWidth>=720)poster.src=hdPoster.src};
hdPoster.src='https://i.ytimg.com/vi/'+filmId+'/maxresdefault.jpg';
function setBackground(playing){
 host.replaceChildren();
 if(playing){
  const frame=document.createElement('iframe');
  frame.title='대파사망사건 배경 영상';
  frame.tabIndex=-1;
  frame.setAttribute('aria-hidden','true');
  frame.allow='autoplay; encrypted-media';
  frame.src='https://www.youtube-nocookie.com/embed/'+filmId+'?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist='+filmId;
  host.append(frame);
 }
 motionButton.textContent=playing?'배경 영상 정지':'배경 영상 재생';
 motionButton.setAttribute('aria-pressed',String(playing));
}
motionButton.onclick=()=>setBackground(!host.firstChild);
let resumeBackground=false;
new MutationObserver(()=>{
 if(modal.open && host.firstChild){resumeBackground=true;setBackground(false)}
}).observe(modal,{attributes:true,attributeFilter:['open']});
modal.addEventListener('close',()=>{if(resumeBackground){resumeBackground=false;setBackground(true)}});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.center-title,.skills-grid article,.planning-heading,.experience article').forEach(el=>{el.classList.add('reveal');observer.observe(el)})}
