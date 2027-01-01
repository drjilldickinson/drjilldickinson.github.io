document.documentElement.classList.add('js');
(function(){
var shot=document.querySelector('.shot');
if(shot){if('IntersectionObserver' in window){new IntersectionObserver(function(e,o){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');o.disconnect();}});},{threshold:.25}).observe(shot);}else{shot.classList.add('in');}}
var steps=[].slice.call(document.querySelectorAll('.step'));
steps.forEach(function(s){s.querySelector('.hd').addEventListener('click',function(){steps.forEach(function(x){var on=x===s;x.classList.toggle('active',on);x.querySelector('.hd').setAttribute('aria-expanded',on);});});});
var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
function pick(t){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on;});t.focus();}
tabs.forEach(function(b,i){b.addEventListener('click',function(){pick(b);});b.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick(tabs[(i+1)%tabs.length]);}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick(tabs[(i+tabs.length-1)%tabs.length]);}});});
})();
