/* OS Quest: logika permainan, data soal, dan tampilan */
/* Utilitas, progres pemain (XP, bintang, lencana), dan penyimpanan */
const $=s=>document.querySelector(s),sh=a=>[...a].sort(()=>Math.random()-.5);

let P;try{P=JSON.parse(localStorage.getItem("osq"))}catch(e){}
P=P||{xp:0,st:{},bd:[]};
const save=()=>{try{localStorage.setItem("osq",JSON.stringify(P))}catch(e){}};
const rank=()=>[...RANK].reverse().find(r=>P.xp>=r[0]);
const next=()=>RANK.find(r=>r[0]>P.xp);
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2400)}
function award(k){if(!P.bd.includes(k)){P.bd.push(k);toast(BD[k][0]+" Lencana: "+BD[k][1]);save()}}
function addXp(n){const r=rank()[1];P.xp+=n;save();if(rank()[1]!==r)setTimeout(()=>toast("🎉 Naik pangkat: "+rank()[1]+"!"),600)}

/* Data: pangkat, lencana, materi, dan soal tiap level */
const RANK=[[0,"Pemula"],[100,"Operator"],[250,"Administrator"],[400,"Kernel Master"]];
const BD={first:["🥉","Langkah Pertama","Selesaikan 1 level"],combo:["🔥","Combo Master","Jawab benar 5x beruntun"],perfect:["⭐","Sempurna","Dapat 3 bintang"],cli:["⌨️","Jagoan Terminal","Selesaikan level CLI"],boss:["🏆","Juara OS","Kalahkan Boss"]};
const mc=(q,o,a,e)=>({t:"mc",q,o,a,e});
const S=[
{n:"Pengertian & Fungsi",ic:"🖥️",intro:"Sistem operasi (OS) adalah perangkat lunak yang mengatur perangkat keras dan menjadi perantara antara pengguna, aplikasi, dan hardware. Fungsinya: mengelola proses, memori, penyimpanan, dan perangkat input/output.",
q:[mc("Peran utama sistem operasi adalah…",["Perantara pengguna/aplikasi dan perangkat keras","Mempercepat internet","Menggantikan CPU"],0),
mc("Mana yang BUKAN fungsi OS?",["Mengelola memori","Mengelola berkas","Mengetik dokumen untuk pengguna"],2),
mc("Urutan lapisan dari atas ke bawah:",["Pengguna → Aplikasi → OS → Hardware","Hardware → OS → Aplikasi → Pengguna","Aplikasi → Pengguna → Hardware → OS"],0)]},
{n:"Jenis-jenis OS",ic:"📱",intro:"Windows (Microsoft, PC), Linux (open source, server dan PC), macOS (Apple, laptop), Android (Google, berbasis kernel Linux), iOS (Apple, iPhone dan iPad).",
q:[mc("OS open source dan gratis adalah…",["Linux","iOS","macOS"],0),mc("Android dibangun di atas kernel…",["Windows","Linux","macOS"],1),mc("OS yang hanya berjalan di perangkat Apple:",["Ubuntu","macOS","Windows"],1),mc("Ubuntu dan Debian adalah contoh…",["Distro Linux","Versi Windows","Aplikasi Android"],0)]},
{n:"Komponen & Booting",ic:"⚙️",intro:"Kernel adalah inti OS. Shell adalah antarmuka perintah. File system mengatur penyimpanan berkas. Booting: BIOS/UEFI melakukan POST, lalu bootloader dijalankan, kernel dimuat, dan desktop tampil.",
q:[mc("Inti OS yang mengatur CPU dan memori disebut…",["Shell","Kernel","Driver"],1),mc("Aturan penamaan dan penyimpanan berkas disebut…",["File system","Bootloader","Registry"],0),
{t:"order",q:"Urutkan proses booting dari awal sampai akhir!",it:["BIOS/UEFI menjalankan POST","Bootloader dijalankan","Kernel dimuat ke memori","Desktop/login tampil"]}]},
{n:"CLI & Terminal",ic:"⌨️",cli:1,intro:"CLI memakai perintah teks, GUI memakai ikon dan jendela. Perintah dasar: ls (lihat isi folder), cd (pindah folder), mkdir (buat folder), pwd (lihat lokasi), touch (buat berkas).",
q:[mc("Antarmuka berbasis ikon dan jendela disebut…",["CLI","GUI","BIOS"],1),
{t:"cmd",q:"Tulis perintah untuk melihat isi folder:",a:["ls"]},{t:"cmd",q:"Tulis perintah untuk membuat folder bernama tugas:",a:["mkdir tugas"]},{t:"cmd",q:"Tulis perintah untuk masuk ke folder bernama tugas:",a:["cd tugas"]},{t:"cmd",q:"Tulis perintah untuk melihat lokasi folder saat ini:",a:["pwd"]}]},
{n:"Manajemen OS",ic:"🧠",intro:"Manajemen proses mengatur program yang berjalan dan jatah CPU. Manajemen memori membagi RAM. Manajemen penyimpanan mengatur berkas di disk. Manajemen perangkat memakai driver untuk mengendalikan hardware.",
q:[mc("Pembagian jatah waktu CPU untuk program termasuk…",["Manajemen proses","Manajemen penyimpanan","Manajemen perangkat"],0),mc("Memori yang dipakai program saat berjalan adalah…",["Disk","RAM","Printer"],1),mc("Driver dipakai OS untuk…",["Mengendalikan perangkat keras","Mempercantik desktop","Menghapus virus"],0),
{t:"order",q:"Urutkan siklus hidup sebuah proses!",it:["Dibuat (new)","Siap (ready)","Berjalan (running)","Selesai (terminated)"]}]},
{n:"BOSS: Raja Kernel",ic:"👑",boss:1,intro:"Soal acak dari semua level. Kamu punya 3 nyawa. Semoga berhasil!",q:null}
];

/* Tampilan: HUD dan peta level */
function hud(h){const nx=next(),lo=rank()[0],pct=nx?(P.xp-lo)/(nx[0]-lo)*100:100;
return`<div class="hud"><b>${rank()[1]}</b><div class="bar" title="XP"><i style="width:${pct}%"></i></div><b>${P.xp} XP</b>${h!=null?`<b aria-label="Nyawa">${"❤️".repeat(h)}${"🖤".repeat(3-h)}</b>`:""}</div>`}
function map(){const done=i=>P.st[i]>0;
$("#app").innerHTML=hud()+`<div class="title"><h1>OS Quest</h1><p>Taklukkan 5 level, kalahkan Boss, kumpulkan lencana!</p></div><div class="map">`+S.map((s,i)=>{const lk=i>0&&!done(i-1);const st=P.st[i]||0;
return`<button class="st ${s.boss?"boss":""}" ${lk?"disabled":""} data-i="${i}"><span class="ic">${lk?"🔒":s.ic}</span><span><h3>${s.boss?"":"Level "+(i+1)+": "}${s.n}</h3><small>${lk?"Selesaikan level sebelumnya":"⭐".repeat(st)+"☆".repeat(3-st)}</small></span></button>`}).join("")+`</div><div class="card"><h2>Lencana</h2><div class="badges">`+Object.entries(BD).map(([k,v])=>`<div class="bd ${P.bd.includes(k)?"":"off"}"><span>${v[0]}</span><b>${v[1]}</b><br><small>${v[2]}</small></div>`).join("")+`</div></div><p style="text-align:center"><button class="btn alt" id="rs">Reset progres</button></p>`;
document.querySelectorAll(".st").forEach(b=>b.onclick=()=>start(+b.dataset.i));
$("#rs").onclick=()=>{if(confirm("Hapus semua progres?")){P={xp:0,st:{},bd:[]};save();map()}}}

/* Logika permainan: soal, nyawa, combo, hasil level */
let R;
function start(i){const s=S[i];let qs=s.q;if(s.boss)qs=sh(S.flatMap(x=>x.q||[]).filter(q=>q.t=="mc")).slice(0,6);
R={i,qs,k:0,h:3,combo:0,best:0,gain:0,intro:1};intro()}
function intro(){const s=S[R.i];$("#app").innerHTML=hud(R.h)+`<div class="card"><div class="big">${s.ic}</div><h2>${s.n}</h2><p>${s.intro}</p><p><button class="btn" id="go">Mulai misi!</button> <button class="btn alt" id="bk">Peta</button></p></div>`;
$("#go").onclick=ask;$("#bk").onclick=map}
function ask(){const q=R.qs[R.k];
const dots=`<div class="dots">${R.qs.map((_,j)=>`<i class="${j<R.k?"on":""}"></i>`).join("")}</div>`;
$("#app").innerHTML=hud(R.h)+`<div class="card">${dots}<div class="q">${q.q}</div><div id="a"></div><div class="fb" id="fb" aria-live="polite"></div><div id="nx"></div>${R.combo>1?`<small>🔥 Combo x${Math.min(R.combo,3)}</small>`:""}</div>`;
const a=$("#a");
if(q.t=="mc"){sh(q.o.map((t,j)=>({t,ok:j==q.a}))).forEach(o=>{const b=document.createElement("button");b.className="opt";b.textContent=o.t;b.onclick=()=>{if(R.done)return;res(o.ok,b,q);if(!o.ok)[...a.children].find(x=>x.textContent==q.o[q.a]).classList.add("ok")};a.append(b)})}
if(q.t=="cmd"){a.innerHTML=`<input class="cmd" id="ci" autocomplete="off" autocapitalize="off" placeholder="$ ketik perintah" aria-label="Perintah"><p><button class="btn" id="ck">Jalankan</button></p>`;
const run=()=>{if(R.done)return;const v=$("#ci").value.trim().replace(/^\$\s*/,"").replace(/\s+/g," ").toLowerCase();const ok=q.a.includes(v);res(ok,$("#ci"),q);$("#ci").readOnly=true;if(!ok)$("#fb").textContent+=" Jawaban benar: "+q.a[0]};$("#ck").onclick=run;$("#ci").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();run()}});$("#ci").focus()}
if(q.t=="order"){const pick=[];a.innerHTML=`<div class="tray" id="tr"></div><div class="tray" id="pl"></div><p><button class="btn alt" id="ru">Ulangi susunan</button></p>`;
const draw=()=>{$("#tr").innerHTML="";$("#pl").innerHTML="";pick.forEach((t,n)=>{const b=document.createElement("button");b.className="opt";b.textContent=(n+1)+". "+t;$("#tr").append(b)});
sh(q.it.filter(t=>!pick.includes(t))).forEach(t=>{const b=document.createElement("button");b.className="opt";b.textContent=t;b.onclick=()=>{if(R.done)return;pick.push(t);draw();if(pick.length==q.it.length){const ok=pick.every((t,n)=>t==q.it[n]);res(ok,$("#tr"),q);if(!ok)$("#fb").textContent+=" Urutan benar: "+q.it.join(" → ")}};$("#pl").append(b)})};
draw();$("#ru").onclick=()=>{if(!R.done){pick.length=0;draw()}}}
R.done=0}
function res(ok,el,q){R.done=1;const fb=$("#fb");
if(ok){R.combo++;R.best=Math.max(R.best,R.combo);const g=10*Math.min(R.combo,3);R.gain+=g;addXp(g);el.classList.add("ok");fb.className="fb ok";fb.textContent="✅ Benar! +"+g+" XP";if(R.best>=5)award("combo")}
else{R.combo=0;R.h--;el.classList.add("bad");fb.className="fb bad";fb.textContent="💥 Salah, nyawa berkurang."}
document.querySelector(".hud").outerHTML=hud(R.h);
$("#nx").innerHTML=`<button class="btn" id="n">Lanjut</button>`;$("#n").onclick=()=>{R.k++;if(R.h<=0)end(0);else if(R.k>=R.qs.length)end(1);else ask()};$("#n").focus()}
function end(win){const s=S[R.i];let st=0;
if(win){st=R.h;addXp(20);P.st[R.i]=Math.max(P.st[R.i]||0,st);award("first");if(st==3)award("perfect");if(s.cli)award("cli");if(s.boss)award("boss");save()}
$("#app").innerHTML=hud()+`<div class="card" style="text-align:center"><div class="big">${win?"🎉":"😵"}</div><h2>${win?"Level selesai!":"Nyawa habis"}</h2><p>${win?"Bintang: "+"⭐".repeat(st)+"☆".repeat(3-st)+" · Bonus +20 XP":"Baca materinya lagi, lalu coba lagi."}</p><p>XP dari misi ini: ${R.gain}${win?" + 20":""}</p><p><button class="btn" id="m">Kembali ke peta</button> <button class="btn alt" id="r">Main lagi</button></p></div>`;
$("#m").onclick=map;$("#r").onclick=()=>start(R.i)}
map();


/* Musik latar: mulai setelah sentuhan/klik pertama (aturan browser), bisa dijeda */
(function(){
const a=$("#bgm"),b=$("#mus");let want=true;
try{want=localStorage.getItem("osq-music")!=="off"}catch(e){}
a.volume=.5;
const paint=()=>{const on=!a.paused;b.textContent=on?"🔊":"🔇";b.classList.toggle("off",!on);b.setAttribute("aria-pressed",on)};
const play=()=>a.play().then(paint).catch(paint);
const pref=v=>{try{localStorage.setItem("osq-music",v?"on":"off")}catch(e){}};
b.onclick=e=>{e.stopPropagation();want=a.paused;pref(want);want?play():(a.pause(),paint())};
const first=()=>{document.removeEventListener("pointerdown",first);document.removeEventListener("keydown",first);if(want&&a.paused)play()};
document.addEventListener("pointerdown",first);document.addEventListener("keydown",first);
document.addEventListener("visibilitychange",()=>{if(document.hidden)a.pause();else if(want)play();paint()});
a.addEventListener("play",paint);a.addEventListener("pause",paint);
if(want)play();paint();
})();