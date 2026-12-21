// Back-to-top, footer year, search
(function(){
var t=document.querySelector(".totop");
window.addEventListener("scroll",function(){t.hidden=window.scrollY<400});
t.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
document.getElementById("yr").textContent=new Date().getFullYear();
var box=document.querySelector(".search-box"),btn=document.querySelector(".search-btn"),q=document.getElementById("q"),res=document.getElementById("results");
btn.addEventListener("click",function(){box.hidden=!box.hidden;if(!box.hidden)q.focus()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")box.hidden=true});
q.addEventListener("input",function(){
var v=q.value.trim().toLowerCase();res.innerHTML="";if(v.length<2)return;
window.SITE_INDEX.filter(function(p){return p[1].indexOf(v)>-1||p[0].indexOf(v)>-1}).forEach(function(p){
var li=document.createElement("li"),a=document.createElement("a");a.href=p[0];
a.textContent=p[0].replace(".html","")||"home";li.appendChild(a);res.appendChild(li)});
if(!res.children.length)res.innerHTML="<li><a href='#'>No results</a></li>";});
})();
// Hamburger menu and active page highlight
(function(){
var cur=document.body.dataset.page;
document.querySelectorAll("nav a").forEach(function(a){if(a.dataset.page===cur){a.classList.add("active");a.setAttribute("aria-current","page")}});
var b=document.querySelector(".burger"),m=document.getElementById("menu");
b.addEventListener("click",function(){var o=m.classList.toggle("open");b.setAttribute("aria-expanded",o)});
m.addEventListener("click",function(e){if(e.target.tagName==="A"){m.classList.remove("open");b.setAttribute("aria-expanded","false")}});
})();

// Gallery: filter + lightbox with previous/next
(function(){
var lb=document.querySelector(".lightbox");if(!lb)return;
var img=lb.querySelector("img"),cap=lb.querySelector("p"),cur=0;
var all=[].slice.call(document.querySelectorAll(".gitem"));
function vis(){return all.filter(function(i){return !i.hidden})}
document.querySelectorAll(".chip").forEach(function(c){c.addEventListener("click",function(){
document.querySelectorAll(".chip").forEach(function(x){x.classList.remove("on")});c.classList.add("on");
all.forEach(function(i){i.hidden=c.dataset.f!=="all"&&i.dataset.cat!==c.dataset.f})})});
function show(n){var v=vis();if(!v.length)return;cur=(n+v.length)%v.length;var s=v[cur].querySelector("img");
img.src=s.src;img.alt=s.alt;cap.textContent=v[cur].querySelector("figcaption").textContent}
function open(i){show(vis().indexOf(i));lb.hidden=false;lb.querySelector(".lb-close").focus()}
all.forEach(function(i){i.addEventListener("click",function(){open(i)});i.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open(i)}})});
lb.querySelector(".lb-prev").addEventListener("click",function(){show(cur-1)});
lb.querySelector(".lb-next").addEventListener("click",function(){show(cur+1)});
lb.querySelector(".lb-close").addEventListener("click",function(){lb.hidden=true});
lb.addEventListener("click",function(e){if(e.target===lb)lb.hidden=true});
document.addEventListener("keydown",function(e){if(lb.hidden)return;if(e.key==="Escape")lb.hidden=true;if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});
})();
