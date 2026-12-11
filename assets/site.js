(function(){
var d=document,h=d.documentElement;h.classList.add('js');
function ready(f){d.readyState!=='loading'?f():d.addEventListener('DOMContentLoaded',f)}
ready(function(){
 var els=d.querySelectorAll('.scard,.lcard,.step,.cc,.cbox2,.cmap,.faq details,.note2,.banner,.fgrid>div');
 for(var i=0;i<els.length;i++)els[i].classList.add('rv');
 if(!('IntersectionObserver' in window)){for(var j=0;j<els.length;j++)els[j].classList.add('in');return}
 var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
 for(var k=0;k<els.length;k++)io.observe(els[k]);
});
d.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('.burger');
 if(b){var hd=b.closest('header');var o=hd.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');return}
 var a=e.target.closest&&e.target.closest('.nav a');
 if(a){var h2=a.closest('header');h2.classList.remove('open');var bb=h2.querySelector('.burger');if(bb)bb.setAttribute('aria-expanded','false')}
});
})();
