// ======= SLIDER =======
(function(){
  const slides = document.querySelectorAll('.slide');
  const dotsWrap = document.getElementById('dots');
  let index = 0;
  let autoplay = true;

  // create dots
  slides.forEach((s,i)=>{
    const d = document.createElement('button');
    d.className = 'dot-btn';
    d.dataset.idx = i;
    d.setAttribute('aria-label', 'Go to slide ' + (i+1));
    d.style.width = '10px';
    d.style.height = '10px';
    d.style.borderRadius = '50%';
    d.style.border = 'none';
    d.style.background = i===0 ? '#ff4d4d' : '#ddd';
    d.style.margin = '0 6px';
    d.addEventListener('click', ()=> goTo(i));
    dotsWrap.appendChild(d);
  });

  function update(){
    slides.forEach((s,i)=>{
      s.classList.toggle('active', i===index);
      dotsWrap.children[i].style.background = i===index ? '#ff4d4d' : '#ddd';
    });
  }

  function goTo(i){
    index = (i + slides.length) % slides.length;
    autoplay = false;
    update();
  }

  document.getElementById('prevSlide').addEventListener('click', ()=> { goTo(index - 1); });
  document.getElementById('nextSlide').addEventListener('click', ()=> { goTo(index + 1); });

  setInterval(()=> {
    if(!autoplay) return;
    index = (index + 1) % slides.length;
    update();
  }, 4500);

  update();
})();

// ======= SIDEBAR toggles =======
(function(){
  const sidebar = document.getElementById('sidebar');
  const hamburger = document.getElementById('hamburger');
  const closeSidebar = document.getElementById('closeSidebar');
  hamburger.addEventListener('click', ()=> {
    sidebar.classList.add('open');
    sidebar.setAttribute('aria-hidden','false');
  });
  closeSidebar.addEventListener('click', ()=> {
    sidebar.classList.remove('open');
    sidebar.setAttribute('aria-hidden','true');
  });

  document.addEventListener('click', (e)=>{
    if(!sidebar.contains(e.target) && !hamburger.contains(e.target) && sidebar.classList.contains('open')) {
      sidebar.classList.remove('open');
      sidebar.setAttribute('aria-hidden','true');
    }
  });
})();

// ======= FLASH SALE TIMER =======
(function(){
  let remaining = 6*3600 + 24*60 + 36; // 6h24m36s
  const el = document.getElementById('flashTimer');

  function fmt(n){ return String(n).padStart(2,'0'); }
  function tick(){
    if(remaining <= 0) { if(el) el.textContent = '00h : 00m : 00s'; return; }
    const h = Math.floor(remaining/3600);
    const m = Math.floor((remaining%3600)/60);
    const s = remaining%60;
    if (el) el.textContent = `${fmt(h)}h : ${fmt(m)}m : ${fmt(s)}s`;
    remaining--;
  }
  tick();
  setInterval(tick,1000);
})();

// ======= SPONSORED HORIZONTAL SCROLLER =======
(function(){
  const inner = document.getElementById('sponsoredInner');
  const navs = document.querySelectorAll('.spon-nav');
  navs.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const dir = Number(btn.dataset.dir);
      inner.scrollBy({ left: dir * 340, behavior:'smooth' });
    });
  });
})();

// ======= cookie popup =========
(function(){
  const cookie = document.getElementById('cookie');
  const accept = document.getElementById('acceptCookie');
  const close = document.getElementById('closeCookie');

  if(localStorage.getItem('auza_cookies') === 'yes') {
    cookie.style.display = 'none';
  }

  accept.addEventListener('click', ()=>{
    localStorage.setItem('auza_cookies','yes');
    cookie.style.display = 'none';
  });
  close.addEventListener('click', ()=> cookie.style.display = 'none');
})();

// ======= floating promo close =========
(function(){
  const promo = document.getElementById('floatingPromo');
  const close = document.getElementById('closePromo');
  close.addEventListener('click', ()=> promo.style.display = 'none');
  
})();

// ======= scroll to top ========
(function(){
  const toTop = document.getElementById('toTop');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 300) toTop.style.display = 'flex';
    else toTop.style.display = 'none';
  });
  toTop.addEventListener('click', ()=> window.scrollTo({ top:0, behavior:'smooth' }));
})();

// ======= cart behavior & add-to-cart demo ========
(function(){
  document.querySelectorAll('.btn.add').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const countEl = document.querySelector('.cart-count');
      let n = Number(countEl.textContent || '0');
      n++;
      countEl.textContent = n;
      // small visual feedback
      btn.textContent = 'Added';
      btn.disabled = true;
      setTimeout(()=>{ btn.textContent = 'Add to cart'; btn.disabled = false; }, 900);
    });
  });
})();

// ======= small UI behaviors ========
(function(){
  // dropdown menus (basic)
  document.querySelectorAll('.dropdown').forEach(dd=>{
    dd.addEventListener('click', (e)=>{
      e.currentTarget.classList.toggle('open');
      const menu = e.currentTarget.querySelector('.dropdown-menu');
      if(menu) {
        const visible = menu.getAttribute('aria-hidden') === 'false';
        menu.style.display = visible ? 'none' : 'block';
        menu.setAttribute('aria-hidden', visible ? 'true' : 'false');
      }
    });
  });
})();

// Phones landing page script
document.addEventListener('DOMContentLoaded', ()=> {

  // HAMBURGER
  const side = document.getElementById('sideMenu');
  const ham = document.getElementById('hamburger');
  const closeMenu = document.getElementById('closeMenu');
  ham.addEventListener('click', ()=> { side.classList.add('open'); side.setAttribute('aria-hidden','false'); });
  closeMenu.addEventListener('click', ()=> { side.classList.remove('open'); side.setAttribute('aria-hidden','true'); });
  document.addEventListener('click', (e)=> {
    if (!side.contains(e.target) && !ham.contains(e.target)) side.classList.remove('open');
  });

  // HERO SLIDER (auto rotate + dots)
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dotsWrap = document.getElementById('heroDots');
  let index = 0, heroAuto = true;

  slides.forEach((s,i)=>{
    const d = document.createElement('button');
    d.className = 'hero-dot';
    d.dataset.idx = i;
    d.style.width = '10px'; d.style.height = '10px'; d.style.borderRadius = '50%';
    d.style.margin = '0 6px'; d.style.border = 'none';
    d.style.background = i===0 ? '#ff4d4d' : '#ddd';
    d.addEventListener('click', ()=> goTo(i));
    dotsWrap.appendChild(d);
  });

  function updateHero() {
    slides.forEach((s,i)=> {
      s.classList.toggle('active', i===index);
      dotsWrap.children[i].style.background = i===index ? '#ff4d4d' : '#ddd';
    });
  }
  function goTo(i){ index = (i + slides.length) % slides.length; heroAuto = false; updateHero(); }
  document.addEventListener('visibilitychange', ()=> heroAuto = document.visibilityState === 'visible');

  setInterval(()=> { if(!heroAuto) return; index = (index+1)%slides.length; updateHero(); }, 4500);

  updateHero();

  // TOP DEALS SCROLLER
  const dealsInner = document.getElementById('dealsInner');
  document.querySelectorAll('.deal-nav').forEach(btn=>{
    btn.addEventListener('click', ()=> {
      const dir = Number(btn.dataset.dir);
      dealsInner.scrollBy({ left: dir * 520, behavior: 'smooth' });
    });
  });

  // hide / show scroll-to-top
  const toTop = document.getElementById('toTop');
  window.addEventListener('scroll', ()=> {
    if (window.scrollY > 300) toTop.style.display = 'flex';
    else toTop.style.display = 'none';
  });
  toTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

  // Cookie
  const cookie = document.getElementById('cookie');
  const accept = document.getElementById('acceptCookie');
  const close = document.getElementById('closeCookie');
  if (localStorage.getItem('auza_cookie') === 'ok') cookie.style.display = 'none';
  accept && accept.addEventListener('click', ()=> { localStorage.setItem('auza_cookie','ok'); cookie.style.display = 'none'; });
  close && close.addEventListener('click', ()=> cookie.style.display = 'none');

  // Floating promo close
  const fp = document.getElementById('floatingPromo');
  const closePromo = document.getElementById('closePromo');
  closePromo && closePromo.addEventListener('click', ()=> fp.style.display = 'none');

  // Search button navigates to category page
  const sBtn = document.getElementById('searchBtn');
  const sInput = document.getElementById('searchInput');
  sBtn.addEventListener('click', ()=> {
    const q = (sInput.value || '').trim();
    // send to phones category search if query empty, else to general search page
    if (q === '') window.location.href = 'category.html?cat=Phones';
    else window.location.href = 'category.html?cat=Phones&search=' + encodeURIComponent(q);
  });

  // Small demo: cart count from localStorage
  const cartCountEls = document.querySelectorAll('.cart-count');
  const cart = JSON.parse(localStorage.getItem('auza_cart') || '[]');
  cartCountEls.forEach(el => el.textContent = cart.length);

  // Accessibility: keyboard close side menu with Escape
  document.addEventListener('keydown', (e)=> { if(e.key === 'Escape') side.classList.remove('open'); });

});

document.querySelectorAll('.brand-circle').forEach(circle => {
  const imgs = circle.querySelectorAll('img');
  let index = 0;
  imgs[index].classList.add('active');

  setInterval(() => {
    imgs[index].classList.remove('active');
    index = (index + 1) % imgs.length;
    imgs[index].classList.add('active');
  }, 2000); // change image every 2 seconds
});

// Run only on DOM load
document.addEventListener('DOMContentLoaded', () => {

  // Mini slideshows inside product and bundle cards
  document.querySelectorAll('.product-images, .bundle-images').forEach(container => {
    const imgs = container.querySelectorAll('img');
    if (imgs.length <= 1) return;
    let index = 0;
    imgs[index].classList.add('active');
    setInterval(() => {
      imgs[index].classList.remove('active');
      index = (index + 1) % imgs.length;
      imgs[index].classList.add('active');
    }, 2000);
  });

  // Countdown Timer
  const countdownEl = document.getElementById('bw-countdown');
  if(countdownEl){
    const saleEnd = new Date();
    saleEnd.setDate(saleEnd.getDate() + 7); // Sale lasts 7 days

    function updateCountdown() {
      const now = new Date();
      const diff = Math.max(0, saleEnd - now);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      if (countdownEl) countdownEl.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();
  }

});




// AUTO SLIDER
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide(i) {
    slides.forEach(s => s.classList.remove("active"));
    slides[i].classList.add("active");
}

document.getElementById("next").onclick = () => {
    index = (index + 1) % slides.length;
    showSlide(index);
};

document.getElementById("prev").onclick = () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
};

setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
}, 4000);


// COUNTDOWN TIMER
let endTime = new Date().getTime() + (4 * 60 * 60 * 1000);

setInterval(() => {
    let now = new Date().getTime();
    let diff = endTime - now;

    let hrs = Math.floor(diff / (1000 * 60 * 60));
    let mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    let secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerText =
        `${hrs}h : ${mins}m : ${secs}s`;
}, 1000);


 function toggleDropdown() {
    const dropdown = document.getElementById("helpDropdown");
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
  }

  function startLiveChat() {
    alert("Starting live chat...");
    // Replace with actual live chat URL or function
  }

  function openWhatsApp() {
    window.open("https://wa.me/055665687", "_blank");
    // Replace with your WhatsApp business number
  }

  // Optional: Close dropdown if clicked outside
  window.onclick = function(event) {
    if (!event.target.matches('.help-button')) {
      const dropdown = document.getElementById("helpDropdown");
      if (dropdown.style.display === "block") {
        dropdown.style.display = "none";
      }
    }
  }