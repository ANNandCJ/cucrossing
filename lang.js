(function(){var d=document.documentElement,s=null;try{s=localStorage.getItem('lang')}catch(e){}
var l=s||((navigator.language||'en').toLowerCase().indexOf('fr')===0?'fr':'en');
d.setAttribute('data-lang',l);d.lang=l;
window.toggleLang=function(){l=l==='en'?'fr':'en';d.setAttribute('data-lang',l);d.lang=l;try{localStorage.setItem('lang',l)}catch(e){}}})();
