const photos = [
  {src:"images/photo1.jpg", title:"Tera Hero Bhaiwa 😎❤️", text:"Bhai hoon… thoda stylish hona to banta hai na? 😂"},
  {src:"images/photo2.jpg", title:"Attitude thoda zaroori hai 😌", text:"Warna log bhai ko seriously kaise lenge? 😎✨"},
  {src:"images/photo3.jpg", title:"Seedha-saadha bhai… kabhi-kabhi 😂", text:"Photo dekh ke zyada impress mat hona. Real life mein aur zyada pareshan karta hoon. 😂"},
  {src:"images/photo4.jpg", title:"Bhai ka formal version 🖤", text:"Aaj ke liye bas itna hi handsome. Baaki kal. 😌"},
  {src:"images/photo5.jpg", title:"Hero mode: ON 🔥", text:"Rakhi special edition — limited time only. 😂❤️"},
  {src:"images/photo6.jpg", title:"Last but not least ❤️", text:"Style apni jagah, tum sab ki khushi sabse important. 🫶🏻"}
];

const letter = `Tum sab hamesha khush aur salamat raho. ❤️

Abhi to main padh raha hoon, mere paas tum logon ko dene ke liye kuch khaas nahi hai. 🥹

Lekin jis din kamane lagunga, bata dena kya chahiye. 😌❤️

Aur mujhe bhi ek cheez chahiye… bas woh paane mein mujhe support karna. 🫶🏻

Waise ye future ki baatein hain… abhi se serious hone ki zarurat nahi. 😂

Bas haste raho, muskurate raho aur kabhi-kabhi mujhe yaad bhi kar liya karo. ❤️`;

const loader = document.getElementById("loader");
window.addEventListener("load", () => setTimeout(() => loader.classList.add("hide"), 1900));

const particleBox = document.getElementById("particles");
for(let i=0;i<55;i++){
  const p=document.createElement("span");
  p.className="particle";
  p.style.left=Math.random()*100+"vw";
  p.style.top=Math.random()*100+"vh";
  p.style.animationDelay=(Math.random()*2.5)+"s";
  p.style.transform=`scale(${0.5+Math.random()*1.7})`;
  particleBox.appendChild(p);
}

const balloonBox=document.getElementById("balloons");
const balloonChars=["🎈","🎈","🎈","🎈","🎈"];
function spawnBalloon(){
  const b=document.createElement("span");
  b.className="balloon";
  b.textContent=balloonChars[Math.floor(Math.random()*balloonChars.length)];
  b.style.left=(Math.random()*100)+"vw";
  b.style.animationDuration=(8+Math.random()*8)+"s";
  b.style.fontSize=(28+Math.random()*26)+"px";
  balloonBox.appendChild(b);
  setTimeout(()=>b.remove(),17000);
}
setInterval(spawnBalloon,1300);

const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

document.getElementById("startBtn").addEventListener("click",()=>{
  document.getElementById("surprise").scrollIntoView({behavior:"smooth"});
  startTyping();
  playMusic();
});

let typed=false;
function startTyping(){
  if(typed)return;
  typed=true;
  const el=document.getElementById("letterText");
  let i=0;
  function type(){
    if(i<=letter.length){
      el.textContent=letter.slice(0,i++);
      setTimeout(type,18);
    }
  }
  type();
}

let index=0;
const img=document.getElementById("galleryImage");
const title=document.getElementById("captionTitle");
const text=document.getElementById("captionText");
const current=document.getElementById("currentPhoto");
const num=document.getElementById("photoNumber");
const stage=document.querySelector(".gallery-stage");

function renderPhoto(newIndex){
  index=(newIndex+photos.length)%photos.length;
  stage.classList.add("change");
  setTimeout(()=>{
    img.src=photos[index].src;
    title.textContent=photos[index].title;
    text.textContent=photos[index].text;
    const n=String(index+1).padStart(2,"0");
    current.textContent=n; num.textContent=n;
    stage.classList.remove("change");
  },260);
}
document.getElementById("prevBtn").addEventListener("click",()=>renderPhoto(index-1));
document.getElementById("nextBtn").addEventListener("click",()=>renderPhoto(index+1));

let touchX=0;
stage.addEventListener("touchstart",e=>touchX=e.changedTouches[0].screenX,{passive:true});
stage.addEventListener("touchend",e=>{
  const dx=e.changedTouches[0].screenX-touchX;
  if(Math.abs(dx)>45) renderPhoto(index+(dx<0?1:-1));
},{passive:true});

const audio=document.getElementById("bgMusic");
const musicBtn=document.getElementById("musicBtn");
const musicText=document.getElementById("musicText");
function playMusic(){
  audio.play().then(()=>{
    musicBtn.classList.add("playing"); musicText.textContent="Playing";
  }).catch(()=>{ musicText.textContent="Add Song"; });
}
musicBtn.addEventListener("click",()=>{
  if(audio.paused) playMusic();
  else {audio.pause();musicBtn.classList.remove("playing");musicText.textContent="Music";}
});

document.getElementById("cashBtn").addEventListener("click",()=>{
  const msg=document.getElementById("cashMessage");
  msg.classList.toggle("show");
  for(let i=0;i<18;i++){
    const b=document.createElement("span");
    b.className="balloon";
    b.textContent=["💸","💵","💰"][i%3];
    b.style.position="fixed"; b.style.left=(20+Math.random()*60)+"vw"; b.style.bottom="-50px";
    b.style.animationDuration=(2+Math.random()*2)+"s";
    document.body.appendChild(b);
    setTimeout(()=>b.remove(),4500);
  }
});

document.getElementById("replayBtn").addEventListener("click",()=>{
  window.scrollTo({top:0,behavior:"smooth"});
  setTimeout(()=>{typed=false;document.getElementById("letterText").textContent="";},900);
});

window.addEventListener("keydown",e=>{
  if(e.key==="ArrowLeft")renderPhoto(index-1);
  if(e.key==="ArrowRight")renderPhoto(index+1);
});
