// 1. Initialize Lenis
const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smooth: true });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

// 2. HERO ANIMATION
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader-curtain');
    const navbar = document.querySelector('.navbar');
    const heroItems = document.querySelectorAll('.reveal-item');
    const lines = document.querySelectorAll('.h-line');
    let allChars = [];

    // Safe Text Splitter
    lines.forEach(line => {
        const span = line.querySelector('span');
        const target = span || line;
        const text = target.innerText;
        target.innerHTML = text.split('').map(char => `<span class="char">${char}</span>`).join('');
        allChars.push(...target.querySelectorAll('.char'));
    });

    // Randomize Start Positions
    allChars.forEach(char => {
        const randomX = (Math.random() - 0.5) * 300;
        const randomY = (Math.random() - 0.5) * 300;
        const randomRot = (Math.random() - 0.5) * 90;
        char.style.transform = `translate3d(${randomX}px, ${randomY}px, 0) rotate(${randomRot}deg)`;
    });

    // Sequence
    setTimeout(() => {
        loader.classList.add('slide-up');
        setTimeout(() => {
            navbar.classList.add('visible');
            allChars.forEach((char, index) => {
                setTimeout(() => {
                    char.style.transform = ''; // Reset to CSS default (0,0,0)
                    char.classList.add('visible');
                }, index * 20);
            });
            heroItems.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('visible');
                }, 1000 + (index * 200));
            });
        }, 500); 
    }, 500);
});

// 3. STAGGERED SCROLL REVEAL
const popUpElements = document.querySelectorAll('.pop-up');
const staggerGrids = document.querySelectorAll('.stagger-grid');
const observerOptions = { threshold: 0.2 };

const popObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('visible');
            popObserver.unobserve(entry.target);
        }
    });
}, observerOptions);
popUpElements.forEach(el => popObserver.observe(el));

staggerGrids.forEach(grid => {
    const children = grid.children;
    Array.from(children).forEach(child => child.classList.add('pop-child'));
    const gridObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                Array.from(children).forEach((child, index) => {
                    setTimeout(() => child.classList.add('visible'), index * 100);
                });
                gridObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    gridObserver.observe(grid);
});

// 4. TECH STACK
const techSection = document.getElementById('techstack');
const techHexes = document.querySelectorAll('.tech-hex');
const honeycombGrid = document.getElementById('honeycombGrid');
const techObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            techHexes.forEach((hex, index) => {
                const dir = hex.getAttribute('data-dir');
                let startTransform = '';
                if(dir.includes('top')) startTransform += 'translateY(-50px) ';
                if(dir.includes('bottom')) startTransform += 'translateY(50px) ';
                if(dir.includes('left')) startTransform += 'translateX(-50px) ';
                if(dir.includes('right')) startTransform += 'translateX(50px) ';
                if(dir === 'zoom') startTransform += 'scale(0.5) ';
                hex.style.transform = startTransform;
                void hex.offsetWidth;
                setTimeout(() => { hex.classList.add('show'); hex.style.transform = 'translate(0,0) scale(1)'; }, index * 100);
            });
            techObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
techObserver.observe(techSection);
techSection.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 20;
    const y = (window.innerHeight / 2 - e.pageY) / 20;
    honeycombGrid.style.transform = `translate(${x}px, ${y}px)`;
});

// 5. WHEEL
const wheel = document.getElementById('projectWheel');
const cards = document.querySelectorAll('.project-card');
const cardCount = cards.length;
const radius = 400; const theta = 360 / cardCount;
let currentRotation = 0;
cards.forEach((card, index) => {
    const angle = theta * index;
    card.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
});
let isDragging = false; let startX = 0; let previousRotation = 0; let mouseDownX = 0;
const wheelStage = document.querySelector('.wheel-stage');
wheelStage.addEventListener('mousedown', (e) => { isDragging = true; startX = e.pageX; mouseDownX = e.pageX; wheel.style.cursor = 'grabbing'; });
document.addEventListener('mouseup', () => { isDragging = false; previousRotation = currentRotation; wheel.style.cursor = 'grab'; });
document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.pageX - startX;
    currentRotation = previousRotation + (dx * 0.5);
    wheel.style.transform = `rotateY(${currentRotation}deg)`;
});

// 6. MODALS
const projectModal = document.getElementById('projectModal');
const certModal = document.getElementById('certModal');
const closeProject = document.getElementById('closeProject');
const closeCert = document.getElementById('closeCert');
const pTitle = document.querySelector('.proj-title'); const pDesc = document.querySelector('.proj-desc'); const pImg = document.querySelector('.proj-img'); const pStack = document.querySelector('.proj-stack-tags'); const pGit = document.querySelector('.proj-git'); const pDemo = document.querySelector('.proj-demo');
const cTitle = document.querySelector('.modal-title'); const cDesc = document.querySelector('.modal-desc'); const cImg = document.querySelector('.modal-img');

cards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (Math.abs(e.pageX - mouseDownX) > 5) return;
        const t = card.getAttribute('data-title'); const d = card.getAttribute('data-desc'); const i = card.getAttribute('data-img'); const s = card.getAttribute('data-stack').split(','); const g = card.getAttribute('data-git'); const dem = card.getAttribute('data-demo');
        pTitle.textContent = t; pDesc.textContent = d; pImg.src = i; pGit.href = g; pDemo.href = dem;
        pStack.innerHTML = ''; s.forEach(tech => { const span = document.createElement('span'); span.textContent = tech.trim(); pStack.appendChild(span); });
        projectModal.classList.add('active'); lenis.stop();
    });
});
document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', () => {
        const t = card.getAttribute('data-title'); const d = card.getAttribute('data-desc'); const i = card.getAttribute('data-img');
        cTitle.textContent = t; cDesc.textContent = d; cImg.src = i;
        certModal.classList.add('active'); lenis.stop();
    });
});
[closeProject, closeCert].forEach(btn => btn.addEventListener('click', () => { document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active')); lenis.start(); }));
document.querySelectorAll('.modal-overlay').forEach(m => m.addEventListener('click', (e) => { if(e.target === m) { m.classList.remove('active'); lenis.start(); } }));

// 7. SCROLL SPY
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-item');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });
    navItems.forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('href').includes(current)) {
            li.classList.add('active');
        }
    });
});