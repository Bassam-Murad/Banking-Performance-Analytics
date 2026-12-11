/* Bamour navigation + procedural data-intelligence artwork. No external libraries. */
(function(){
'use strict';
const body=document.body,sidebar=document.getElementById('sidebar'),toggle=document.getElementById('projects-toggle'),submenu=document.getElementById('project-menu'),collapse=document.getElementById('collapse-nav'),mobile=document.getElementById('mobile-menu'),scrim=document.getElementById('nav-scrim'),small=window.matchMedia('(max-width:760px)'),reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
function setProject(open){if(!toggle||!submenu)return;toggle.setAttribute('aria-expanded',String(open));submenu.hidden=!open;}
function setCollapsed(on){body.classList.toggle('nav-collapsed',on);if(collapse){collapse.setAttribute('aria-expanded',String(!on));collapse.setAttribute('aria-label',on?'Expand sidebar':'Collapse sidebar');}}
if(toggle)toggle.addEventListener('click',()=>{if(body.classList.contains('nav-collapsed')&&!small.matches){setCollapsed(false);setProject(true);}else setProject(toggle.getAttribute('aria-expanded')!=='true');});
if(collapse)collapse.addEventListener('click',()=>setCollapsed(!body.classList.contains('nav-collapsed')));
function setMobile(open){if(!sidebar||!mobile||!scrim)return;sidebar.classList.toggle('open',open);mobile.setAttribute('aria-expanded',String(open));mobile.setAttribute('aria-label',open?'Close navigation':'Open navigation');scrim.hidden=!open;if(open)setCollapsed(false);}
if(mobile)mobile.addEventListener('click',()=>setMobile(mobile.getAttribute('aria-expanded')!=='true'));
if(scrim)scrim.addEventListener('click',()=>setMobile(false));
if(sidebar)sidebar.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(small.matches)setMobile(false);}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile&&mobile.getAttribute('aria-expanded')==='true'){setMobile(false);mobile.focus();}});
small.addEventListener('change',()=>{setMobile(false);setCollapsed(false);});
const caseLinks=[...document.querySelectorAll('.case-nav a')];
if(caseLinks.length){
 const sections=caseLinks.map(a=>({a,el:document.getElementById(a.hash.slice(1))})).filter(x=>x.el);
 let pending=false;
 function markCase(el){sections.forEach(({a,el:target})=>{const active=target===el;a.classList.toggle('current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
 function trackCase(){pending=false;if(!sections.length)return;let current=sections[0].el,threshold=Math.max(90,Math.min(180,innerHeight*.23));for(const {el} of sections)if(el.getBoundingClientRect().top<=threshold)current=el;if(window.scrollY>0&&window.scrollY+innerHeight>=document.documentElement.scrollHeight-8)current=sections[sections.length-1].el;markCase(current);}
 function scheduleCase(){if(!pending){pending=true;requestAnimationFrame(trackCase);}}
 sections.forEach(({a,el})=>a.addEventListener('click',()=>markCase(el)));
 window.addEventListener('scroll',scheduleCase,{passive:true});window.addEventListener('resize',scheduleCase);window.addEventListener('hashchange',scheduleCase);trackCase();
}
const canvas=document.getElementById('intelligence-canvas');if(!canvas)return;
const ctx=canvas.getContext('2d');if(!ctx)return;
const art=canvas.parentElement;art.classList.add('canvas-ready');
let w=640,h=560,frame=0,inView=true,last=0,clock=0,mouseX=0,mouseY=0;
const N=360,points=Array.from({length:N},(_,i)=>{const z=1-2*(i+.5)/N,a=i*Math.PI*(3-Math.sqrt(5)),r=Math.sqrt(1-z*z);return {x:r*Math.cos(a),y:z,z:r*Math.sin(a),gold:i%13===0};});
const edges=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=points[i],b=points[j],dx=a.x-b.x,dy=a.y-b.y,dz=a.z-b.z;if(dx*dx+dy*dy+dz*dz<.064)edges.push([i,j]);}
function size(){const box=art.getBoundingClientRect();if(!box.width||!box.height)return;const dpr=Math.min(2,window.devicePixelRatio||1);w=box.width;h=box.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw(clock);}
function draw(t){
ctx.clearRect(0,0,w,h);const cx=w*.50,cy=h*.47,R=Math.min(w,h)*.31,rot=t*.19+mouseX*.15,tilt=.28+mouseY*.12,cr=Math.cos(rot),sr=Math.sin(rot),ct=Math.cos(tilt),st=Math.sin(tilt);
const grad=ctx.createRadialGradient(cx,cy,R*.05,cx,cy,R*1.65);grad.addColorStop(0,'rgba(255,240,120,.075)');grad.addColorStop(1,'rgba(255,240,120,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
for(let row=0;row<14;row++){ctx.beginPath();for(let i=0;i<72;i++){const x=i*w/71,y=h*.72+row*3.2+Math.sin(i*.18+t*.6+row*.17)*h*.035+Math.sin(i*.08-row*.25-t*.4)*h*.026;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.strokeStyle='rgba(235,235,235,'+(0.035+row*.006)+')';ctx.lineWidth=.6;ctx.stroke();}
const pp=points.map(p=>{let x=p.x*cr+p.z*sr,z=-p.x*sr+p.z*cr,y=p.y*ct-z*st;z=p.y*st+z*ct;let k=3/(3-z);return{x:cx+x*R*k,y:cy+y*R*k,z,k,gold:p.gold};});
for(const [i,j] of edges){const a=pp[i],b=pp[j];const alpha=.035+.10*((a.z+b.z+2)/4);ctx.strokeStyle='rgba(225,225,225,'+alpha+')';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
for(let j=0;j<3;j++){ctx.save();ctx.translate(cx,cy);ctx.rotate((j-1)*.78+t*.05*(j%2?-1:1));ctx.strokeStyle=j===1?'rgba(255,240,120,.18)':'rgba(230,230,230,.16)';ctx.lineWidth=.8;ctx.setLineDash(j===1?[2,6]:[]);ctx.beginPath();ctx.ellipse(0,0,R*1.58,R*.44,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);const a=t*.48+j*2.1;ctx.fillStyle='#fff078';ctx.shadowColor='#fff078';ctx.shadowBlur=11;ctx.beginPath();ctx.arc(Math.cos(a)*R*1.58,Math.sin(a)*R*.44,2.4,0,Math.PI*2);ctx.fill();ctx.restore();}
pp.sort((a,b)=>a.z-b.z).forEach(p=>{const a=.25+.65*(p.z+1)/2;ctx.fillStyle=p.gold?'rgba(255,240,120,'+a+')':'rgba(240,240,240,'+a+')';ctx.beginPath();ctx.arc(p.x,p.y,(p.gold?1.8:.85)*p.k,0,Math.PI*2);ctx.fill();});
ctx.strokeStyle='rgba(255,240,120,.28)';ctx.lineWidth=.7;ctx.setLineDash([2,7]);ctx.beginPath();ctx.arc(cx,cy,R*1.83,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
for(let i=0;i<5;i++){const a=t*.26+i*Math.PI*2/5,rr=R*1.83,x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;ctx.fillStyle='#fff078';ctx.globalAlpha=.75;ctx.fillRect(x-1.5,y-1.5,3,3);ctx.globalAlpha=1;}
}
function loop(now){frame=0;if(reduced.matches||!inView||document.hidden)return;if(last)clock+=Math.min((now-last)/1000,.05);last=now;draw(clock);frame=requestAnimationFrame(loop);}
function start(){if(!frame&&!reduced.matches&&inView&&!document.hidden){last=0;frame=requestAnimationFrame(loop);}else if(reduced.matches)draw(0);}
function stop(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;}
art.addEventListener('pointermove',e=>{const b=art.getBoundingClientRect();mouseX=(e.clientX-b.left)/b.width-.5;mouseY=(e.clientY-b.top)/b.height-.5;});art.addEventListener('pointerleave',()=>{mouseX=mouseY=0;});
if('ResizeObserver' in window)new ResizeObserver(size).observe(art);else window.addEventListener('resize',size);
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(inView)start();else stop();},{threshold:0.01}).observe(art);
document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
reduced.addEventListener('change',()=>{stop();start();});
size();start();
})();