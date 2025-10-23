// Minimal JS for Kabul Mart — scan only + animated background + confetti + footer year
(() => {
  // Menu animation
  const menu = document.getElementById('menu');
  if (menu) menu.addEventListener('click', () => menu.classList.toggle('open'));

  // Camera dialog (demo)
  const camDialog = document.getElementById('cameraDialog');
  const scanBtn = document.getElementById('scanBtn');
  if (scanBtn && camDialog) scanBtn.addEventListener('click', () => camDialog.showModal());
  const closeCam = document.getElementById('closeCam');
  if (closeCam && camDialog) closeCam.addEventListener('click', () => camDialog.close());

  // Feedback after "scan" (demo)
  const photo = document.getElementById('photoInput');
  const result = document.getElementById('result');
  if (photo && result) {
    photo.addEventListener('change', () => {
      result.innerHTML = '✅ Scan captured. Points will be applied after verification.';
      burst();
    });
  }

  // Animated background
  const c = document.getElementById('bg');
  const ctx = c.getContext('2d');
  let w, h, t=0, dots=[];
  const N = 90;
  function resize(){
    w = c.width = window.innerWidth * devicePixelRatio;
    h = c.height = window.innerHeight * devicePixelRatio;
  }
  window.addEventListener('resize', resize); resize();

  function initDots(){
    dots = Array.from({length:N}, () => ({
      x: Math.random()*w, y: Math.random()*h,
      vx: 0, vy: 0
    }));
  }
  initDots();

  function loop(){
    t += 0.004;
    ctx.clearRect(0,0,w,h);
    for(const d of dots){
      const a = Math.sin(d.x*0.0009 + t) + Math.cos(d.y*0.0007 - t);
      d.vx += Math.cos(a)*0.2; d.vy += Math.sin(a)*0.2;
      d.vx *= 0.96; d.vy *= 0.96;
      d.x += d.vx; d.y += d.vy;
      if(d.x<0||d.x>w||d.y<0||d.y>h){ d.x=Math.random()*w; d.y=Math.random()*h; d.vx=d.vy=0; }

      const g = ctx.createLinearGradient(d.x-10,d.y-10,d.x+10,d.y+10);
      g.addColorStop(0,'rgba(17,74,121,0.8)');
      g.addColorStop(1,'rgba(181,31,46,0.8)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 2.2*devicePixelRatio, 0, Math.PI*2);
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();

  // Confetti burst
  function burst(){
    for(let i=0;i<24;i++){
      const s = document.createElement('span');
      s.className = 'confetti';
      s.style.setProperty('--x', (Math.random()*2-1)*120 + 'px');
      s.style.setProperty('--y', (Math.random()*-1)*160 + 'px');
      s.style.left = (window.innerWidth/2) + 'px';
      s.style.top = (window.innerHeight/2) + 'px';
      document.body.appendChild(s);
      setTimeout(()=>s.remove(), 1200);
    }
  }
  const style = document.createElement('style');
  style.textContent = `.confetti{position:fixed;width:6px;height:6px;background:linear-gradient(90deg,#114a79,#b51f2e);
    box-shadow:0 0 18px rgba(17,74,121,.5); transform:translate(-50%,-50%); animation:pop 1.1s ease-out forwards}
    @keyframes pop{to{transform:translate(calc(-50% + var(--x)), calc(-50% + var(--y))) rotate(200deg); opacity:0}}`;
  document.head.appendChild(style);

  // Footer year
  const y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();
})();