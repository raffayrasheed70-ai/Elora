import {useEffect,useRef,useState} from 'react';
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export function useSmooth(path){const l=useRef();
useEffect(()=>{if(still())return;const n=new Lenis({lerp:.08});l.current=n;n.on('scroll',ScrollTrigger.update);const f=t=>n.raf(t*1000);gsap.ticker.add(f);return()=>{gsap.ticker.remove(f);n.destroy()}},[]);
useEffect(()=>{l.current?l.current.scrollTo(0,{immediate:true}):scrollTo(0,0);
const c=gsap.context(()=>{if(still())return;
gsap.from('.hero h1 i',{yPercent:110,stagger:.12,duration:1.4,ease:'power4.out',delay:sessionStorage.seen?0:2});sessionStorage.seen=1;
gsap.utils.toArray('section:not(.hero) h2').forEach(h=>gsap.from(h,{y:80,skewY:5,opacity:0,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 90%'}}));
gsap.utils.toArray('.campaign img').forEach(i=>gsap.fromTo(i,{scale:1.3,yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:i.parentNode,scrub:true}}));
const mm=gsap.matchMedia();mm.add('(min-width: 761px)',()=>{const s=document.querySelector('.pin'),t=s?.querySelector('.track');if(!t)return;const d=()=>t.scrollWidth-innerWidth;gsap.to(t,{x:()=>-d(),ease:'none',scrollTrigger:{trigger:s,pin:true,scrub:1,end:()=>'+='+d(),invalidateOnRefresh:true}})})});
return()=>c.revert()},[path]);}
export function Loader(){const[on,set]=useState(!sessionStorage.seen&&!still());useEffect(()=>{const t=setTimeout(()=>set(false),2200);return()=>clearTimeout(t)},[]);return on?<div className="loader" aria-hidden="true"><span>ÉLORA</span></div>:null}
export function Cursor(){const r=useRef();useEffect(()=>{if(!matchMedia('(pointer:fine)').matches||still())return;const x=gsap.quickTo(r.current,'x',{duration:.35}),y=gsap.quickTo(r.current,'y',{duration:.35});let b;
const m=e=>{r.current.style.opacity=1;x(e.clientX);y(e.clientY);const n=e.target.closest('.btn');if(b&&b!==n)gsap.to(b,{x:0,y:0});b=n;r.current.classList.toggle('big',!!e.target.closest('a,button'));if(n){const q=n.getBoundingClientRect();gsap.to(n,{x:(e.clientX-q.left-q.width/2)*.2,y:(e.clientY-q.top-q.height/2)*.3})}};addEventListener('pointermove',m);return()=>removeEventListener('pointermove',m)},[]);return <div ref={r} className="cursor" aria-hidden="true"/>}
