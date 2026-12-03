(function(){var h=document.querySelector('.site-header');var b=document.querySelector('.menu-btn');var m=document.getElementById('mobile-menu');if(!h||!b||!m)return;
function setOpen(o){h.classList.toggle('nav-open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');if(o){m.removeAttribute('hidden');}else{m.setAttribute('hidden','');}}
b.addEventListener('click',function(){setOpen(!h.classList.contains('nav-open'));});
window.addEventListener('resize',function(){if(window.innerWidth>900){setOpen(false);}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setOpen(false);}});})();
