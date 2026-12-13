const $ = (s) => document.querySelector(s);
const nav = $("#nav");
$("#menuToggle").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const modal = $("#cardModal");
let memberData = null;
$("#joinForm").addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.currentTarget).entries());
  memberData = data;
  const cleanName = data.name.trim().toUpperCase();
  $("#cardName").textContent = cleanName;
  $("#cardAge").textContent = data.age;
  $("#cardYear").textContent = new Date().getFullYear();
  const suffix = String(Date.now()).slice(-6);
  $("#cardId").textContent = `ASC-${new Date().getFullYear()}-${suffix}`;
  const groupLink = window.ASC_CONFIG?.groupLink || "";
  const groupButton = $("#groupLink");
  if (groupLink.includes("GANTI_LINK_GRUP_ASC")) {
    groupButton.href = "#";
    groupButton.textContent = "Atur link grup terlebih dahulu";
    groupButton.classList.add("disabled");
  } else {
    groupButton.href = groupLink;
    groupButton.textContent = "Lanjut ke Grup ASC ↗";
    groupButton.classList.remove("disabled");
  }
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
});
$("#closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
function closeModal() { modal.classList.remove("show"); modal.setAttribute("aria-hidden", "true"); }

$("#downloadCard").addEventListener("click", () => {
  if (!memberData) return;
  const canvas = document.createElement("canvas");
  canvas.width = 1200; canvas.height = 750;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 1200, 750);
  grad.addColorStop(0, "#080e25"); grad.addColorStop(.55, "#252d68"); grad.addColorStop(1, "#111735");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1200, 750);
  // Star field
  for (let i=0;i<150;i++){ const x=(i*197)%1200, y=(i*317)%750; ctx.fillStyle=i%5===0?"#9beaff":"#ffffff"; ctx.globalAlpha=.25+(i%4)*.16; ctx.beginPath(); ctx.arc(x,y,i%9===0?3:1.5,0,Math.PI*2); ctx.fill(); }
  ctx.globalAlpha=1;
  // Orbital artwork
  ctx.save(); ctx.translate(965,380); ctx.strokeStyle="#aab8ff88"; ctx.lineWidth=3;
  [115,175,235].forEach(r=>{ctx.beginPath();ctx.ellipse(0,0,r,r*.72,-.35,0,Math.PI*2);ctx.stroke();});
  const sun=ctx.createRadialGradient(-15,-15,5,0,0,70);sun.addColorStop(0,"#fff5bd");sun.addColorStop(.5,"#ffbd65");sun.addColorStop(1,"#e96b45");ctx.fillStyle=sun;ctx.beginPath();ctx.arc(0,0,65,0,Math.PI*2);ctx.fill();ctx.restore();
  ctx.strokeStyle="#7185e8";ctx.lineWidth=3;ctx.strokeRect(28,28,1144,694);
  ctx.fillStyle="#aab5ff";ctx.font="bold 48px Arial";ctx.fillText("✦ ASC",75,115);
  ctx.fillStyle="#d3dcff";ctx.font="24px Arial";ctx.letterSpacing="5px";ctx.fillText("ASTRONOMY SPACE COMMUNITY",78,158);
  ctx.fillStyle="#8f9eff";ctx.font="bold 26px Arial";ctx.fillText("COMMUNITY MEMBER",78,330);
  ctx.fillStyle="#ffffff";ctx.font="bold 62px Arial";
  let name=memberData.name.trim().toUpperCase(); while(ctx.measureText(name).width>760){ctx.font="bold 48px Arial";} ctx.fillText(name,78,415);
  ctx.fillStyle="#b6c2eb";ctx.font="23px Arial";ctx.fillText(`MEMBER SINCE  ${new Date().getFullYear()}`,78,500);
  ctx.fillText(`AGE  ${memberData.age}`,78,545);
  ctx.fillStyle="#91a1e7";ctx.font="20px Arial";ctx.fillText($("#cardId").textContent,78,650);
  ctx.fillStyle="#8290bd";ctx.font="17px Arial";ctx.fillText("KEEP LOOKING UP. THE UNIVERSE IS WAITING.",78,685);
  const link=document.createElement("a");link.download=`ASC-Member-${name.replace(/[^A-Z0-9]+/g,"-")}.png`;link.href=canvas.toDataURL("image/png");link.click();
});
$("#groupLink").addEventListener("click", e => {
  const link = window.ASC_CONFIG?.groupLink || "";
  if (!link || link.includes("GANTI_LINK_GRUP_ASC")) {
    e.preventDefault();
    alert("Link grup belum diatur. Buka config.js lalu ganti dengan link undangan grup ASC.");
  }
});