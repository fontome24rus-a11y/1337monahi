/* Scroll → temple gate → real page. No external dependencies or autoplay audio. */
(()=>{'use strict';
const dialog=document.getElementById('clan-intro'),skip=document.getElementById('intro-skip'),replay=document.getElementById('intro-replay'),root=document.documentElement;
if(!dialog||!skip||!replay||typeof dialog.showModal!=='function')return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),key='lotus.v5.intro.seen';
const effectsOff=()=>{try{return JSON.parse(localStorage.getItem('lotus.v2.motion'))===false}catch{return false}};
const seen=()=>{try{return sessionStorage.getItem(key)==='1'}catch{return false}};
const mark=()=>{try{sessionStorage.setItem(key,'1')}catch{}};
let hold=0,exit=0,active=false,previous=null;
function finish(){clearTimeout(hold);clearTimeout(exit);active=false;root.classList.remove('intro-active','intro-entering');if(dialog.open)dialog.close();dialog.classList.remove('is-gate');if(previous&&previous!==document.body&&previous.isConnected)previous.focus({preventScroll:true});else{const main=document.getElementById('main');if(main){main.setAttribute('tabindex','-1');main.focus({preventScroll:true});}}previous=null;}
function openGate(){if(!active)return;if(reduced.matches||effectsOff()){finish();return}dialog.classList.add('is-gate');root.classList.add('intro-entering');exit=setTimeout(finish,2800);}
function play(){if(active||reduced.matches||effectsOff())return;previous=document.activeElement;dialog.classList.remove('is-gate');try{dialog.showModal()}catch{return}active=true;root.classList.add('intro-active');mark();skip.focus({preventScroll:true});hold=setTimeout(openGate,3450);}
skip.addEventListener('click',()=>{if(active)finish()});dialog.addEventListener('cancel',e=>{e.preventDefault();if(active)finish()});dialog.addEventListener('close',()=>{if(active&&!dialog.open)finish()});
replay.hidden=false;replay.addEventListener('click',()=>{if(reduced.matches||effectsOff())return;window.scrollTo({top:0,behavior:'instant'});play()});
reduced.addEventListener?.('change',e=>{if(e.matches&&active)finish()});
window.addEventListener('pagehide',()=>{if(active)finish()});
if(!seen()&&!location.hash&&!reduced.matches&&!effectsOff())play();
})();
