/* ===== GLOBALS ===== */
const audio1 = document.getElementById('audio1');
const audio2 = document.getElementById('audio2');
let uName = '', musicOn = false, candlesOut = 0, cakeDone = false, loveLevel = 0;
let currentPageNum = 1; // Track which page we're on
const SECRET_PASS = 'Pondattii'; // Change this to your secret password

/* EmailJS Config - Replace with your real keys */
const EJS_KEY = 'OyJdwwII8QW0nba94';
const EJS_SVC = 'service_1og6c7p';
const EJS_TPL = 'template_38bkr2g';

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
    if (window.emailjs && EJS_KEY) {
        (function(){
    emailjs.init("OyJdwwII8QW0nba94");
})();
        console.log('EmailJS initialized successfully');
    }
    setTimeGreeting();
    mkFloatHearts();
    mkSparkles();
    setupMusic();
    setupVidSync();
    setupSwipeCut();
    setupBookSwipe();
    setupTouch();
    document.getElementById('nameIn').addEventListener('keydown', e => { if (e.key === 'Enter') startApp(); });
    document.getElementById('lockPass').addEventListener('keydown', e => { if (e.key === 'Enter') tryUnlock(); });
});

/* ===== TIME GREETING ===== */
function setTimeGreeting() {
    const h = new Date().getHours();
    let msg;
    if (h >= 5 && h < 12) msg = 'Good Morning My Love ☀️';
    else if (h >= 12 && h < 17) msg = 'Good Afternoon Sweetheart 🌤️';
    else if (h >= 17 && h < 21) msg = 'Good Evening My Love ❤️';
    else msg = 'Sweet Night Darling 🌙';
    document.getElementById('time-greet').textContent = msg;
}

/* ===== TOUCH HEARTS ===== */
function setupTouch() {
    const spawn = (x, y) => {
        const c = document.getElementById('touch-fx');
        const icons = ['❤', '💕', '💖', '🎈', '✨'];
        for (let i = 0; i < 3; i++) {
            const s = document.createElement('span');
            s.className = 'tx';
            s.textContent = icons[~~(Math.random() * icons.length)];
            s.style.left = (x + (Math.random() - .5) * 35) + 'px';
            s.style.top = (y + (Math.random() - .5) * 20) + 'px';
            c.appendChild(s);
            setTimeout(() => s.remove(), 1800);
        }
    };
    document.addEventListener('click', e => spawn(e.clientX, e.clientY));
    document.addEventListener('touchstart', e => { const t = e.touches[0]; spawn(t.clientX, t.clientY); }, { passive: true });
}

/* ===== FLOAT HEARTS ===== */
function mkFloatHearts() {
    const b = document.getElementById('float-hearts');
    const ic = ['❤', '💕', '💖', '💗', '💝', '♥', '🌸'];
    for (let i = 0; i < 13; i++) {
        const s = document.createElement('span');
        s.className = 'fh';
        s.textContent = ic[~~(Math.random() * ic.length)];
        s.style.left = Math.random() * 100 + '%';
        s.style.animationDuration = (8 + Math.random() * 11) + 's';
        s.style.animationDelay = Math.random() * 9 + 's';
        s.style.fontSize = (12 + Math.random() * 15) + 'px';
        b.appendChild(s);
    }
}

/* ===== SPARKLES ===== */
function mkSparkles() {
    const c = document.getElementById('sparkles'), ctx = c.getContext('2d');
    let dots = [];
    const rs = () => { c.width = innerWidth; c.height = innerHeight; };
    rs(); window.addEventListener('resize', rs);
    class D {
        constructor() { this.r(); }
        r() { this.x = Math.random() * c.width; this.y = Math.random() * c.height; this.sz = Math.random() * 2 + .4; this.a = Math.random(); this.sp = Math.random() * .016 + .004; this.d = Math.random() > .5 ? 1 : -1; }
        u() { this.a += this.sp * this.d; if (this.a >= 1 || this.a <= 0) this.d *= -1; this.y -= .1; if (this.y < -5) this.r(); }
        w() { ctx.save(); ctx.globalAlpha = this.a * .5; ctx.fillStyle = `hsl(${315 + Math.random() * 40},72%,70%)`; ctx.beginPath(); ctx.arc(this.x, this.y, this.sz, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    }
    for (let i = 0; i < 40; i++) dots.push(new D());
    (function lp() { ctx.clearRect(0, 0, c.width, c.height); dots.forEach(d => { d.u(); d.w(); }); requestAnimationFrame(lp); })();
}

/* ===== MUSIC (DUAL AUDIO) ===== */
function getActiveAudio() {
    if (currentPageNum === 2) return audio1;
    if (currentPageNum >= 3) return audio2;
    return null;
}

function playPageAudio() {
    const active = getActiveAudio();
    if (!active) return;
    // Pause the OTHER audio
    if (active === audio1) { audio2.pause(); audio2.currentTime = audio2.currentTime; }
    else { audio1.pause(); audio1.currentTime = 0; } // Reset audio1 when leaving page 2
    active.volume = 0.4;
    active.play().then(() => {
        musicOn = true;
        document.getElementById('music-btn').classList.remove('paused');
    }).catch(() => {});
}

function pauseAllAudio() {
    audio1.pause();
    audio2.pause();
    musicOn = false;
    document.getElementById('music-btn').classList.add('paused');
}

function setupMusic() {
    document.getElementById('music-btn').addEventListener('click', e => {
        e.stopPropagation();
        const active = getActiveAudio();
        if (!active) return;
        if (active.paused) { playPageAudio(); } else { pauseAllAudio(); }
    });
}

/* ===== VIDEO SYNC (DUAL AUDIO) ===== */
let musicWasPlaying = false;

function setupVidSync() {
    const allVideos = document.querySelectorAll('video');
    allVideos.forEach(v => {
        // Robust click-to-play: works on all browsers/mobile
        v.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (v.paused) {
                v.play().catch(err => console.warn('Video play failed:', err));
            } else {
                v.pause();
            }
        });
        // Touch-to-play for mobile
        v.addEventListener('touchend', (e) => {
            // Only handle taps, not control interactions
            if (e.target.closest('.container-video video')) {
                if (v.paused) {
                    v.play().catch(err => console.warn('Video play failed (touch):', err));
                }
            }
        }, { passive: true });
        v.addEventListener('play', () => {
            allVideos.forEach(other => { if (other !== v && !other.paused) other.pause(); });
            // Pause BOTH audios when video plays
            if (!audio1.paused || !audio2.paused) {
                musicWasPlaying = true;
                audio1.pause(); audio2.pause();
                document.getElementById('music-btn').classList.add('paused');
            }
        });
        v.addEventListener('pause', tryResumeMusic);
        v.addEventListener('ended', () => { v.currentTime = 0; tryResumeMusic(); });
        v.addEventListener('error', e => {
            const src = v.querySelector('source')?.src || v.src || 'unknown';
            console.error('❌ Video error:', src, e);
        });
        v.addEventListener('loadeddata', () => {
            const src = v.querySelector('source')?.src || v.src || 'unknown';
            console.log('✅ Video loaded:', src, '| Resolution:', v.videoWidth, 'x', v.videoHeight);
        });
    });
}

function tryResumeMusic() {
    const anyPlaying = Array.from(document.querySelectorAll('video')).some(v => !v.paused);
    if (!anyPlaying && musicWasPlaying) {
        musicWasPlaying = false;
        playPageAudio(); // Resume the CURRENT page's audio only
    }
}

/* ===== PAGE NAV ===== */
function go(n) {
    // Pause all videos when navigating
    document.querySelectorAll('video').forEach(v => { if (!v.paused) v.pause(); });
    const a = document.querySelector('.pg.active');
    if (a) a.classList.remove('active');
    setTimeout(() => document.getElementById('p' + n).classList.add('active'), 80);

    // Update page tracker
    currentPageNum = n;

    // Audio switching logic
    if (n === 1) {
        pauseAllAudio();
    } else if (n === 2) {
        // Play audio1, stop audio2
        audio2.pause();
        audio1.volume = 0.4;
        audio1.play().then(() => {
            musicOn = true;
            document.getElementById('music-btn').classList.remove('paused');
        }).catch(() => {});
    } else if (n >= 3) {
        // Stop audio1, play audio2
        audio1.pause();
        audio1.currentTime = 0;
        audio2.volume = 0.4;
        audio2.play().then(() => {
            musicOn = true;
            document.getElementById('music-btn').classList.remove('paused');
        }).catch(() => {});
    }
}

/* ===== PAGE 1 → 2 ===== */
function startApp() {
    const inp = document.getElementById('nameIn');
    uName = inp.value.trim();
    if (!uName) { shake(inp); return; }
    document.getElementById('showName').textContent = uName;
    go(2); // go(2) already plays audio1
    setTimeout(() => typeIt("You are the reason my heart beats, the light in my darkest days, and the love of my life. On this special day, I want you to know how much you mean to me... ❤️"), 600);
}
function shake(el) { el.style.borderColor = '#ff4444'; el.style.animation = 'shk .4s ease'; setTimeout(() => { el.style.animation = ''; el.style.borderColor = ''; }, 500); }

/* Typing */
function typeIt(txt) {
    const el = document.getElementById('typeText'), cr = document.querySelector('.caret');
    el.textContent = ''; let i = 0;
    (function t() { if (i < txt.length) { el.textContent += txt[i++]; setTimeout(t, 30); } else if (cr) cr.style.display = 'none'; })();
}

/* ===== GIFT TOGGLE ===== */
function toggleGift(n) {
    const wrap = document.getElementById('gw' + n);
    const reveal = document.getElementById('gReveal' + n);
    const otherN = n === 1 ? 2 : 1;
    const otherWrap = document.getElementById('gw' + otherN);
    const otherReveal = document.getElementById('gReveal' + otherN);
    const isOpen = wrap.classList.contains('opened');

    if (isOpen) {
        // Close this gift
        wrap.classList.remove('opened');
        reveal.classList.remove('open');
        // Pause videos when closing gift 2
        if (n === 2) {
            document.querySelectorAll('#vidSlider video').forEach(v => v.pause());
        }
    } else {
        // Close the other gift first
        otherWrap.classList.remove('opened');
        otherReveal.classList.remove('open');
        if (otherN === 2) {
            document.querySelectorAll('#vidSlider video').forEach(v => v.pause());
        }
        // Open this gift
        wrap.classList.add('opened');
        setTimeout(() => reveal.classList.add('open'), 300);
        // Scroll reveal into view on mobile
        setTimeout(() => {
            reveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 600);
    }
}

/* ===== SLIDERS ===== */
let slideIdx = { photo: 0, vid: 0 };
function slide(type, dir) {
    const container = document.getElementById(type === 'photo' ? 'photoSlider' : 'vidSlider');
    const slides = container.querySelectorAll('.rslide');
    const dotsContainer = document.getElementById(type === 'photo' ? 'photoDots' : 'vidDots');
    const dots = dotsContainer ? dotsContainer.querySelectorAll('.rdot') : [];
    const cur = slideIdx[type];
    const next = (cur + dir + slides.length) % slides.length;

    // Pause any playing video when sliding away
    if (type === 'vid') {
        const v = slides[cur].querySelector('video');
        if (v) v.pause();
    }

    slides[cur].classList.remove('active-s');
    slides[cur].classList.add('exit-l');
    setTimeout(() => slides[cur].classList.remove('exit-l'), 500);
    slides[next].classList.add('active-s');
    slideIdx[type] = next;

    // Update dots
    dots.forEach((d, i) => {
        d.classList.toggle('on', i === next);
    });
}

/* ===== PAGE 4: SECRET LOCK ===== */
function tryUnlock() {
    const inp = document.getElementById('lockPass');
    const val = inp.value.trim().toLowerCase();
    const correct = SECRET_PASS.trim().toLowerCase();
    console.log('Entered:', JSON.stringify(val), 'Expected:', JSON.stringify(correct));
    if (!val) { shake(inp); return; }
    if (val === correct) {
        document.getElementById('lockIcon').textContent = '🔓';
        document.getElementById('lockHint').textContent = '';
        document.getElementById('secretMsg').classList.remove('hidden');
        document.getElementById('lockNext').style.display = '';
        inp.style.display = 'none';
        document.querySelector('#p4 .rbtn').style.display = 'none';
    } else {
        document.getElementById('lockHint').textContent = '❌ Wrong password! Try again...';
        shake(inp);
    }
}

/* ===== BOOK (Dynamic Render - Unique Pages, Zero Duplicates) ===== */
const BOOK_PAGES = [
    { type: 'cover', title: 'Our Love Book', icon: '❤️' },
    { type: 'page', title: '💌 A Love Message', text: 'From the moment I met you, my world changed completely. You brought colors I never knew existed. Every moment feels like a beautiful dream I never want to wake up from.', icon: '🌸' },
    { type: 'page', title: '🌟 Our Memories', text: 'Remember our first laugh together? The way time stopped when our eyes met? Those are the memories I treasure most. Every second with you has been a gift.', icon: '🦋' },
    { type: 'page', title: '💝 What You Mean To Me', text: 'You are my sunrise and sunset, my first thought and last prayer. Your love has healed every wound and filled every void. You are my entire universe.', icon: '🌹' },
    { type: 'page', title: '💫 Forever Yours', text: 'On this special day, know that you deserve all the happiness. I promise to love you more each day, to hold you close, and make every birthday more magical. You are my forever. ❤️', icon: '✨' },
    { type: 'page', title: '🌺 My Promise', text: 'I promise to be your shoulder when you need to cry, your smile when you are sad, and your laughter when you want to be happy. You complete me in every way.', icon: '💐' },
    { type: 'page', title: '💗 You Are My Everything', text: 'In the garden of my heart, you are the most beautiful flower. In the book of my life, you are the most beautiful chapter. You are my everything, always.', icon: '🌷' },
    { type: 'end', title: '~ The End ~', text: 'But our story continues forever...', icon: '💕' }
];

let currentPage = 0; // Index into BOOK_PAGES for the LEFT page
const TOTAL_PAGES = BOOK_PAGES.length;
let isBookAnimating = false;

/* Render a single page's HTML from its data */
function renderPageHTML(pageData, pageIndex) {
    if (!pageData) {
        // Empty page (past the end)
        return '<p style="opacity:.3;font-style:italic">📖</p>';
    }
    if (pageData.type === 'cover') {
        return `<span class="bk-cover-deco">✦</span>
                <h3 class="bk-cover-title">${pageData.title}</h3>
                <span class="bk-cover-heart">${pageData.icon}</span>
                <p class="bk-cover-sub">Tap Next to begin reading</p>
                <span class="bk-cover-deco">✦</span>`;
    }
    if (pageData.type === 'end') {
        return `<h3 class="bk-end-title">${pageData.title}</h3>
                <p>${pageData.text}</p>
                <span class="pg-icon">${pageData.icon}</span>`;
    }
    return `<h3>${pageData.title}</h3>
            <p>${pageData.text}</p>
            <span class="pg-icon">${pageData.icon}</span>`;
}

/* Render the current spread (left + right pages) */
function renderBook() {
    const leftInner = document.getElementById('bkLeftInner');
    const rightInner = document.getElementById('bkRightInner');
    const leftNum = document.getElementById('bkLeftNum');
    const rightNum = document.getElementById('bkRightNum');

    const leftData = BOOK_PAGES[currentPage];
    const rightData = BOOK_PAGES[currentPage + 1] || null;

    // Render left page
    leftInner.innerHTML = renderPageHTML(leftData, currentPage);
    leftNum.textContent = leftData?.type === 'cover' ? '' : (currentPage > 0 ? currentPage : '');

    // Render right page
    if (rightData) {
        rightInner.innerHTML = renderPageHTML(rightData, currentPage + 1);
        rightNum.textContent = currentPage + 1;
        document.getElementById('bkRight').style.visibility = 'visible';
    } else {
        rightInner.innerHTML = '<p style="opacity:.25;font-style:italic">Our love story never ends... 📖</p>';
        rightNum.textContent = '';
        document.getElementById('bkRight').style.visibility = 'visible';
    }

    // Update counter label
    updateBookCounter();

    console.log('Book rendered: left=page ' + currentPage + ', right=page ' + (currentPage + 1));
}

function bookNav(dir) {
    if (isBookAnimating) return;

    if (dir > 0) {
        // Forward: advance by 2 pages (one spread)
        if (currentPage + 2 >= TOTAL_PAGES) return; // Already at or past end
        animatePageTurn(2);
    } else {
        // Backward: go back by 2 pages
        if (currentPage <= 0) return;
        animatePageTurn(-2);
    }
}

function animatePageTurn(delta) {
    isBookAnimating = true;
    const leftPage = document.getElementById('bkLeft');
    const rightPage = document.getElementById('bkRight');

    // Animate out
    leftPage.classList.add('bk-turning-out');
    rightPage.classList.add('bk-turning-out');

    setTimeout(() => {
        // Update state
        currentPage = Math.max(0, Math.min(currentPage + delta, TOTAL_PAGES - 1));

        // Remove out animation, render new content
        leftPage.classList.remove('bk-turning-out');
        rightPage.classList.remove('bk-turning-out');

        renderBook();

        // Animate in
        leftPage.classList.add('bk-turning-in');
        rightPage.classList.add('bk-turning-in');

        setTimeout(() => {
            leftPage.classList.remove('bk-turning-in');
            rightPage.classList.remove('bk-turning-in');
            isBookAnimating = false;
        }, 420);
    }, 380);
}

function updateBookCounter() {
    const counter = document.getElementById('bkCounter');
    if (currentPage === 0) {
        counter.textContent = 'Cover';
    } else if (currentPage >= TOTAL_PAGES - 1) {
        counter.textContent = 'The End';
    } else {
        counter.textContent = 'Pages ' + currentPage + '-' + Math.min(currentPage + 1, TOTAL_PAGES - 1);
    }
}

function setupBookSwipe() {
    const vp = document.getElementById('bkViewport');
    if (!vp) return;
    let sx = 0;
    vp.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    vp.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) < 40) return;
        if (dx < 0) bookNav(1);   // swipe left = next
        else bookNav(-1);          // swipe right = prev
    }, { passive: true });

    // Tap to flip forward
    vp.addEventListener('click', () => {
        bookNav(1);
    });

    // Initial render
    renderBook();
}

/* ===== PAGE 6: LOVE METER ===== */
function tapLove() {
    if (loveLevel >= 100) return;
    loveLevel = Math.min(loveLevel + (5 + ~~(Math.random() * 8)), 100);
    const fill = document.getElementById('meterFill');
    const pct = document.getElementById('meterPct');
    fill.style.width = loveLevel + '%';
    pct.textContent = loveLevel + '%';
    if (loveLevel >= 100) {
        setTimeout(() => {
            document.getElementById('loveSurprise').classList.remove('hidden');
            document.getElementById('loveTapBtn').style.display = 'none';
            document.getElementById('meterNext').style.display = '';
        }, 400);
    }
}

/* ===== PAGE 7: WISH + EMAIL ===== */
function sendWish() {
    const inp = document.getElementById('wishIn');
    const wish = inp.value.trim();

    if (!wish) {
        shake(inp);
        return;
    }

    console.log("Sending:", uName, wish);

    if (!window.emailjs) {
        alert("Email service not loaded da!");
        return;
    }

  emailjs.send(EJS_SVC, EJS_TPL, {
    user_name: uName,
    user_wish: wish
}, "OyJdwwII8QW0nba94")
    .then(function (res) {
        console.log("✅ SUCCESS", res);

        document.getElementById('wishBtn').style.display = 'none';
        inp.style.display = 'none';
        document.querySelector('#p7 .sub-text').style.display = 'none';
        document.getElementById('wishOk').classList.remove('hidden');

        setTimeout(() => go(8), 4000);
    })
    .catch(function (err) {
        console.log("❌ ERROR:", err);
        alert("Email send aagala da 😭 check console");
    });
}

/* ===== CANDLES ===== */
let micPermissionDenied = false;

function blowOne(i) {
    const f = document.getElementById('f' + i);
    if (!f || f.classList.contains('off')) return;
    f.classList.add('off');
    spawnSmoke(f);
    playPoofSound();
    candlesOut++;
    if (candlesOut >= 5) {
        // Hide mic button if visible
        const micBtn = document.getElementById('micBtn');
        if (micBtn) micBtn.style.display = 'none';
        setTimeout(() => {
            document.getElementById('cakeHint').innerHTML = '🎉 All candles out! Swipe to cut! 🍰';
            document.getElementById('swipeZone').classList.remove('hidden');
        }, 500);
    }
}

/* Smoke puff particle effect */
function spawnSmoke(flameEl) {
    const rect = flameEl.getBoundingClientRect();
    const stage = document.getElementById('cakeStage');
    const stageRect = stage.getBoundingClientRect();
    for (let i = 0; i < 6; i++) {
        const s = document.createElement('div');
        s.className = 'smoke-puff';
        s.style.left = (rect.left - stageRect.left + rect.width / 2 - 4 + (Math.random() - 0.5) * 10) + 'px';
        s.style.top = (rect.top - stageRect.top - 2) + 'px';
        s.style.animationDelay = (i * 0.06) + 's';
        s.style.animationDuration = (0.6 + Math.random() * 0.5) + 's';
        stage.appendChild(s);
        setTimeout(() => s.remove(), 1500);
    }
}

/* Synthesized "poof" sound via AudioContext */
function playPoofSound() {
    try {
        const ac = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ac.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, ac.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, ac.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.2);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(ac.currentTime);
        osc.stop(ac.currentTime + 0.2);
        // White noise burst for "poof"
        const bufferSize = ac.sampleRate * 0.12;
        const noiseBuffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.08;
        const noise = ac.createBufferSource();
        noise.buffer = noiseBuffer;
        const ng = ac.createGain();
        ng.gain.setValueAtTime(0.12, ac.currentTime);
        ng.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.12);
        noise.connect(ng);
        ng.connect(ac.destination);
        noise.start(ac.currentTime);
        noise.stop(ac.currentTime + 0.12);
    } catch (e) { /* audio not supported */ }
}

/* ===== MIC BLOW (Mobile Safe — starts on user tap) ===== */
let micActive = false;

function startMicBlow() {
    const micBtn = document.getElementById('micBtn');
    
    // Already active? ignore
    if (micActive) return;
    
    // Check if mic API is available
    if (!navigator.mediaDevices?.getUserMedia) {
        micPermissionDenied = true;
        micBtn.style.display = 'none';
        document.getElementById('cakeHint').textContent = '🕯️ Tap candles to blow them out!';
        return;
    }
    
    // Request mic — this is triggered by user tap so it works on mobile
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
        micActive = true;
        micBtn.innerHTML = '<span>🎤 Listening...</span>';
        micBtn.style.opacity = '0.6';
        micBtn.style.pointerEvents = 'none';
        document.getElementById('cakeHint').textContent = '🎤 Blow into your mic to extinguish candles!';
        
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const analyser = ctx.createAnalyser();
        const source = ctx.createMediaStreamSource(stream);
        source.connect(analyser);
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.3;
        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        const THRESHOLD = 45;
        let lastBlowTime = 0;
        const COOLDOWN = 350;

        (function detectBlow() {
            if (candlesOut >= 5) {
                // Stop stream when done
                stream.getTracks().forEach(t => t.stop());
                return;
            }

            analyser.getByteFrequencyData(dataArray);
            let sum = 0;
            for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
            const avgVolume = sum / dataArray.length;

            // Visual feedback — flames flicker with sound
            if (avgVolume > 20 && avgVolume < THRESHOLD && candlesOut < 5) {
                document.querySelectorAll('.fl:not(.off)').forEach(fl => {
                    fl.style.transform = `rotate(${(Math.random() - 0.5) * 15}deg) scale(${0.8 + Math.random() * 0.3})`;
                });
            }

            const now = Date.now();
            if (avgVolume > THRESHOLD && candlesOut < 5 && (now - lastBlowTime > COOLDOWN)) {
                lastBlowTime = now;
                blowOne(candlesOut);
            }

            requestAnimationFrame(detectBlow);
        })();
    }).catch(() => {
        micPermissionDenied = true;
        micBtn.style.display = 'none';
        document.getElementById('cakeHint').textContent = '🕯️ Tap candles to blow them out!';
    });
}

// Legacy alias — setupMic is called nowhere now but kept for safety
function setupMic() {}

/* ===== SWIPE CUT (ANY HORIZONTAL DIRECTION) ===== */
function setupSwipeCut() {
    const zone = document.getElementById('swipeZone');
    const fill = document.getElementById('swFill');
    let startX = 0;
    let isDragging = false;

    // ---- TOUCH events (mobile) ----
    zone.addEventListener('touchstart', e => {
        if (cakeDone) return;
        startX = e.touches[0].clientX;
        fill.style.width = '0%';
        fill.style.transition = 'none';
    }, { passive: true });

    zone.addEventListener('touchmove', e => {
        if (cakeDone) return;
        const currentX = e.touches[0].clientX;
        const distance = Math.abs(currentX - startX); // ANY direction
        if (distance > 10) {
            const progress = Math.min((distance / 100) * 100, 100);
            fill.style.width = progress + '%';
        }
        if (distance > 80) doCut();
    }, { passive: true });

    zone.addEventListener('touchend', () => {
        if (!cakeDone) {
            fill.style.transition = 'width 0.3s ease';
            fill.style.width = '0%';
        }
    }, { passive: true });

    // ---- MOUSE events (desktop) ----
    zone.addEventListener('mousedown', e => {
        if (cakeDone) return;
        isDragging = true;
        startX = e.clientX;
        fill.style.width = '0%';
        fill.style.transition = 'none';
        e.preventDefault();
    });

    document.addEventListener('mousemove', e => {
        if (!isDragging || cakeDone) return;
        const currentX = e.clientX;
        const distance = Math.abs(currentX - startX); // ANY direction
        if (distance > 10) {
            const progress = Math.min((distance / 100) * 100, 100);
            fill.style.width = progress + '%';
        }
        if (distance > 80) doCut();
    });

    document.addEventListener('mouseup', () => {
        if (isDragging && !cakeDone) {
            isDragging = false;
            fill.style.transition = 'width 0.3s ease';
            fill.style.width = '0%';
        }
        isDragging = false;
    });
}

function doCut() {
    if (cakeDone) return;
    cakeDone = true;

    // Knife slash visual effect
    const stage = document.getElementById('cakeStage');
    const slash = document.createElement('div');
    slash.className = 'knife-slash';
    stage.appendChild(slash);
    setTimeout(() => slash.remove(), 800);

    document.getElementById('ck').classList.add('sliced');
    document.getElementById('swipeZone').classList.add('hidden');
    setTimeout(showCeleb, 700);
}

/* ===== CELEBRATION ===== */
function showCeleb() {
    document.getElementById('finalN').textContent = uName;
    document.getElementById('celeb').classList.remove('hidden');
    launchBalloons();
    launchConfetti();
    // After 4s → fake ending
    setTimeout(() => {
        document.getElementById('celeb').classList.add('hidden');
        showFakeEnd();
    }, 5000);
}

/* ===== FAKE ENDING ===== */
function showFakeEnd() {
    const fe = document.getElementById('fakeEnd');
    fe.classList.remove('hidden');
    // Wait, then show "wait..."
    setTimeout(() => {
        document.getElementById('fakeText').textContent = 'Wait...';
    }, 2000);
    setTimeout(() => {
        fe.classList.add('hidden');
        showRealEnd();
    }, 4000);
}

/* ===== REAL FINAL SURPRISE ===== */
function showRealEnd() {
    document.getElementById('realEndName').textContent = '— For ' + uName + ' ❤️';
    document.getElementById('realEnd').classList.remove('hidden');
    launchBalloons();
    launchConfetti();
}

/* ===== BALLOONS ===== */
function launchBalloons() {
    const box = document.getElementById('balloonBox');
    const cols = ['#ff2d75', '#7b2ff7', '#fbbf24', '#ec4899', '#06b6d4', '#10b981', '#f97316'];
    for (let i = 0; i < 16; i++) {
        setTimeout(() => {
            const b = document.createElement('div');
            b.className = 'bln';
            b.style.left = Math.random() * 100 + '%';
            b.style.background = cols[~~(Math.random() * cols.length)];
            b.style.width = (26 + Math.random() * 16) + 'px';
            b.style.height = (34 + Math.random() * 18) + 'px';
            b.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
            box.appendChild(b);
            setTimeout(() => b.remove(), 6000);
        }, i * 160);
    }
}

/* ===== CONFETTI ===== */
function launchConfetti() {
    const c = document.getElementById('confettiC'), ctx = c.getContext('2d');
    c.width = innerWidth; c.height = innerHeight;
    const cols = ['#ff2d75', '#7b2ff7', '#fbbf24', '#ec4899', '#06b6d4', '#10b981', '#ff6b9d', '#c471f5'];
    let pcs = [];
    for (let i = 0; i < 120; i++) {
        pcs.push({
            x: Math.random() * c.width, y: Math.random() * c.height - c.height,
            w: Math.random() * 8 + 4, h: Math.random() * 5 + 2,
            col: cols[~~(Math.random() * cols.length)],
            vy: Math.random() * 2.5 + 1.5, vx: (Math.random() - .5) * 3,
            ang: Math.random() * 360, spin: (Math.random() - .5) * 7, a: 1
        });
    }
    let f = 0;
    (function draw() {
        ctx.clearRect(0, 0, c.width, c.height); f++;
        pcs.forEach(p => {
            p.x += p.vx; p.y += p.vy; p.ang += p.spin;
            if (f > 90) p.a -= .004;
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.ang * Math.PI / 180);
            ctx.globalAlpha = Math.max(p.a, 0); ctx.fillStyle = p.col;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
        });
        if (f < 260) requestAnimationFrame(draw);
    })();
}

/* Shake keyframe */
const _s = document.createElement('style');
_s.textContent = '@keyframes shk{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}';
document.head.appendChild(_s);
