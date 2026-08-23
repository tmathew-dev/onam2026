const photos=[
["assets/images/celebration/photo-01.jpg","Onam Celebration","h-hero"],
["assets/images/celebration/photo-02.jpg","Onam Together","h-small"],
["assets/images/celebration/photo-03.jpg","Onam Moments","h-small"],
["assets/images/celebration/photo-04.jpg","Onam Details","h-mid"],
["assets/images/celebration/photo-05.jpg","Onam Gathering","h-mid"],
["assets/images/celebration/photo-06.jpg","Friends & Team","h-wide"],
["assets/images/celebration/photo-07.jpg","Candid Moments","h-wide"],
["assets/images/celebration/photo-08.jpg","Candid Moments","h-wide"],
["assets/images/celebration/photo-09.jpg","Group Memories","h-mid"],
["assets/images/celebration/photo-10.jpg","Onam 2026","h-wide"]];
const fallbacks=photos.map((_,i)=>`assets/images/celebration/photo-${String(i+1).padStart(2,"0")}-placeholder.svg`);
const grid=document.getElementById("galleryGrid");
grid.innerHTML=photos.map((p,i)=>`<div class="col-6"><article class="photo-card ${p[2]}" data-i="${i}"><img src="${p[0]}" data-fallback="${fallbacks[i]}" alt="${p[1]}" loading="${i>1?"lazy":"eager"}"><div class="shade"></div><div class="photo-info"><small>ONAM 2026</small><b>${p[1]}</b></div></article></div>`).join("");
document.querySelectorAll(".photo-card img").forEach(img=>img.addEventListener("error",()=>{img.onerror=null;img.src=img.dataset.fallback}));
const modalEl=document.getElementById("photoModal"),modal=new bootstrap.Modal(modalEl),lbImage=document.getElementById("lbImage"),lbCaption=document.getElementById("lbCaption"),lbCount=document.getElementById("lbCount");let current=0;
function showPhoto(i){current=(i+photos.length)%photos.length;lbImage.src=photos[current][0];lbImage.onerror=()=>{lbImage.onerror=null;lbImage.src=fallbacks[current]};lbCaption.textContent=photos[current][1];lbCount.textContent=`${current+1} / ${photos.length}`}
document.querySelectorAll(".photo-card").forEach(c=>c.onclick=()=>{showPhoto(+c.dataset.i);modal.show()});
document.getElementById("prev").onclick=()=>showPhoto(current-1);document.getElementById("next").onclick=()=>showPhoto(current+1);
document.addEventListener("keydown",e=>{if(!modalEl.classList.contains("show"))return;if(e.key==="ArrowLeft")showPhoto(current-1);if(e.key==="ArrowRight")showPhoto(current+1)});
let sx=0;modalEl.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});modalEl.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>45)showPhoto(current+(dx<0?1:-1))},{passive:true});
const hero=document.getElementById("heroImage");hero.addEventListener("error",()=>{hero.onerror=null;hero.src=hero.dataset.fallback});
window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader").classList.add("hide"),700));