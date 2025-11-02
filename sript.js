// === Toast helper ===
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2000);
}

// === Matrix background ===
const canvas=document.getElementById('matrix'),ctx=canvas.getContext('2d');
let W,H,cols,drops;
function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight;const s=14;cols=Math.floor(W/s);drops=new Array(cols).fill(1);ctx.font=s+'px monospace';}
function loop(){ctx.fillStyle='rgba(0,0,0,0.06)';ctx.fillRect(0,0,W,H);ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--neon');for(let i=0;i<cols;i++){const ch=String.fromCharCode(33+Math.random()*94);ctx.fillText(ch,i*14,drops[i]*14);if(drops[i]*14>H&&Math.random()>0.975)drops[i]=0;drops[i]++;}requestAnimationFrame(loop);}
resize();loop();addEventListener('resize',resize);

// === Theme toggle ===
const themeBtn=document.getElementById('theme-toggle');
function applyTheme(mode){if(mode==='light'){document.body.classList.add('light');themeBtn.textContent='🌑';}else{document.body.classList.remove('light');themeBtn.textContent='🌙';}}
themeBtn.onclick=()=>applyTheme(document.body.classList.contains('light')?'dark':'light');
if(window.matchMedia('(prefers-color-scheme: dark)').matches) applyTheme('dark');

// === Terminal ===
const terminal=document.getElementById('terminal'),cmdInput=document.getElementById('cmd-input');
function termPrint(txt){const d=document.createElement('div');d.className='terminal-line fade-in';terminal.appendChild(d);let i=0;function typeChar(){if(i<txt.length){d.textContent+=txt[i];i++;setTimeout(typeChar,25);}else terminal.scrollTop=terminal.scrollHeight;}typeChar();}
document.getElementById('cmd-run').onclick=()=>runCmd(cmdInput.value);
document.getElementById('cmd-clear').onclick=()=>{terminal.innerHTML='';cmdInput.value='';}
function runCmd(cmd){const c=cmd.trim().toLowerCase();if(!c)return;termPrint('> '+cmd);switch(c){case'help':termPrint('Available commands: help | clear | messages');break;case'messages':termPrint('No messages yet.');break;default:termPrint('Command not found.');}}
cmdInput.addEventListener('keypress',e=>{if(e.key==='Enter') runCmd(cmdInput.value)});

// === Platform buttons ===
const platformEls=document.querySelectorAll('.platform-btns button');platformEls.forEach(btn=>btn.onclick=()=>{platformEls.forEach(b=>b.classList.remove('active'));btn.classList.add('active');document.getElementById('profile-platform').textContent='Platform: '+btn.textContent;showToast(btn.textContent+' selected');});

// === Modals ===
function openModal(id){const m=document.getElementById(id);m.classList.add('show');m.setAttribute('aria-hidden','false');}
function closeModal(id){const m=document.getElementById(id);m.classList.remove('show');m.setAttribute('aria-hidden','true');}
document.getElementById('btn-contact').onclick=()=>openModal('contact-modal');
document.getElementById('contact-cancel').onclick=()=>closeModal('contact-modal');
document.getElementById('contact-send').onclick=()=>{showToast('Message sent!');closeModal('contact-modal');}

// admin modal
document.getElementById('btn-admin').onclick=()=>openModal('admin-modal');
document.getElementById('admin-close').onclick=()=>closeModal('admin-modal');
document.getElementById('admin-logout-btn').onclick=()=>{document.getElementById('admin-area').classList.add('hidden');document.getElementById('admin-login-area').style.display='block';showToast('Admin logged out');}

// auth modal
document.getElementById('btn-login').onclick=()=>openModal('auth-modal');
document.getElementById('reg-cancel').onclick=()=>closeModal('auth-modal');
document.getElementById('login-cancel').onclick=()=>closeModal('auth-modal');
document.getElementById('show-register').onclick=()=>{document.getElementById('auth-title').textContent='Register';document.getElementById('register-form').style.display='block';document.getElementById('login-form').classList.add('hidden');}
document.getElementById('show-login').onclick=()=>{document.getElementById('auth-title').textContent='Login';document.getElementById('register-form').style.display='none';document.getElementById('login-form').classList.remove('hidden');}
document.getElementById('reg-submit').onclick=()=>{showToast('User created!');closeModal('auth-modal');}
document.getElementById('login-submit').onclick=()=>{document.getElementById('profile-name').textContent=document.getElementById('login-username').value||'Cyber';document.getElementById('profile-bio').textContent='Logged in';document.getElementById('btn-login').style.display='none';document.getElementById('btn-logout').style.display='inline-flex';closeModal('auth-modal');showToast('Logged in!');}
document.getElementById('btn-logout').onclick=()=>{document.getElementById('profile-name').textContent='Cyber';document.getElementById('profile-bio').textContent='Not logged in';document.getElementById('btn-login').style.display='inline-flex';document.getElementById('btn-logout').style.display='none';showToast('Logged out!');}

// close modal on click outside
document.querySelectorAll('.modal').forEach(m=>m.onclick=e=>{if(e.target===m)m.classList.remove('show');});