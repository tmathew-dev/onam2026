const photos=[
["assets/images/celebration/photo-01.jpg","Onam Celebration"],
["assets/images/celebration/photo-02.jpg","Onam Together"],
["assets/images/celebration/photo-03.jpg","Onam Moments"],
["assets/images/celebration/photo-04.jpg","Onam Moments"],
["assets/images/celebration/photo-05.jpg","Onam Gathering"],
["assets/images/celebration/photo-06.jpg","Friends & Team"],
["assets/images/celebration/photo-07.jpg","Candid Moments"],
["assets/images/celebration/photo-08.jpg","Candid Moments"],
["assets/images/celebration/photo-09.jpg","Group Memories"],
["assets/images/celebration/photo-10.jpg","Onam 2026"]
];
const grid=document.getElementById("galleryGrid");
grid.innerHTML=photos.map((p,i)=>`<article class="card" data-index="${i}">
<img src="${p[0]}" data-fallback="assets/images/celebration/photo-${String(i+1).padStart(2,"0")}-placeholder.svg" alt="${p[1]}" loading="${i<2?"eager":"lazy"}">
<div class="shade"></div><div class="card-info"><small>ONAM 2026</small><b>${p[1]}</b></div></article>`).join("");
document.querySelectorAll(".card img").forEach(img=>img.addEventListener("error",()=>{img.onerror=null;img.src=img.dataset.fallback}));
const hero=document.getElementById("heroImage");hero.addEventListener("error",()=>{hero.onerror=null;hero.src=hero.dataset.fallback});
const modalEl=document.getElementById("photoModal"),modal=new bootstrap.Modal(modalEl),lightImage=document.getElementById("lightImage"),lightTitle=document.getElementById("lightTitle"),lightCount=document.getElementById("lightCount");
let current=0;
function show(i){current=(i+photos.length)%photos.length;lightImage.src=photos[current][0];lightImage.onerror=()=>{lightImage.onerror=null;lightImage.src=`assets/images/celebration/photo-${String(current+1).padStart(2,"0")}-placeholder.svg`};lightTitle.textContent=photos[current][1];lightCount.textContent=`${current+1} / ${photos.length}`}
document.querySelectorAll(".card").forEach(c=>c.onclick=()=>{show(+c.dataset.index);modal.show()});
document.getElementById("prev").onclick=()=>show(current-1);document.getElementById("next").onclick=()=>show(current+1);
document.addEventListener("keydown",e=>{if(!modalEl.classList.contains("show"))return;if(e.key==="ArrowLeft")show(current-1);if(e.key==="ArrowRight")show(current+1)});
let startX=0;modalEl.addEventListener("touchstart",e=>startX=e.touches[0].clientX,{passive:true});modalEl.addEventListener("touchend",e=>{let dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>45)show(current+(dx<0?1:-1))},{passive:true});
window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader").classList.add("hide"),700));