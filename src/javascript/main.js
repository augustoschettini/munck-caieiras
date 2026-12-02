"use strict";
const menu = document.getElementById('menu');
const button = document.querySelector('.menu-button');
const compact = window.matchMedia('(max-width: 58rem)');
function setMenu(open){
  menu.hidden = compact.matches && !open;
  button.hidden = !compact.matches;
  button.setAttribute('aria-expanded', String(compact.matches && open));
}
if(menu && button){
  button.closest('.nav-bar').classList.add('is-enhanced');
  setMenu(false);
  button.addEventListener('click',()=>setMenu(menu.hidden));
  menu.addEventListener('click',e=>{if(e.target.closest('a') && compact.matches)setMenu(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){setMenu(false);button.focus();}});
  compact.addEventListener('change',()=>setMenu(false));
}
