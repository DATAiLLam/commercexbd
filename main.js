// CommerceX Home Page Scripts
document.addEventListener('DOMContentLoaded', () => {
  // Initialize AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 40,
    });
  }

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileMenu.classList.add('hidden');
      }
    });
  }

  // Navbar dynamic glassmorphism elevation on scroll
  const header = document.querySelector('header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 3D Cyber Horizon & Founder Parallax on Hero Section
  const heroSection = document.getElementById('hero-interactive-stage');
  const founderImg = document.getElementById('founder-photo-target');
  const cyberPlane = document.getElementById('cyber-plane-target');

  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      // Subtle realistic drift on founder photo
      if (founderImg) {
        founderImg.style.transform = `translate3d(${x * 12}px, ${y * 10}px, 0)`;
      }

      // Dynamic 3D perspective tilt on grid plane
      if (cyberPlane && window.innerWidth > 768) {
        const rotX = 64 - (y * 8); // 60deg to 68deg
        const rotY = (x * 10);     // -5deg to +5deg
        cyberPlane.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(-30px)`;
      }
    });

    heroSection.addEventListener('mouseleave', () => {
      if (founderImg) founderImg.style.transform = 'translate3d(0, 0, 0)';
      if (cyberPlane) cyberPlane.style.transform = 'rotateX(64deg) rotateY(0deg) translateZ(-30px)';
    });
  }

  // Dynamic Illuminated Grid Matrix (Random colored boxes every second)
  const dynamicCellsContainer = document.getElementById('dynamic-grid-cells');
  if (dynamicCellsContainer) {
    const totalRows = 18;
    const colors = ['emerald', 'emerald', 'emerald', 'coral', 'sage'];
    
    // Spawns 1 to 2 random colored grid boxes
    const spawnRandomGridBox = () => {
      const plane = document.getElementById('cyber-plane-target');
      const planeWidth = plane ? plane.offsetWidth : 1200;
      const totalCols = Math.max(Math.floor(planeWidth / 44), 20);
      
      // Spawn 1 or 2 boxes per tick
      const count = Math.random() > 0.45 ? 2 : 1;
      
      for (let i = 0; i < count; i++) {
        const row = Math.floor(Math.random() * (totalRows - 4)) + 2;
        const col = Math.floor(Math.random() * (totalCols - 6)) + 3;
        
        const box = document.createElement('div');
        const chosenColor = colors[Math.floor(Math.random() * colors.length)];
        box.className = `cyber-grid-box ${chosenColor} cell-fade-anim`;
        box.style.left = `${col * 44}px`;
        box.style.top = `${row * 44}px`;
        
        dynamicCellsContainer.appendChild(box);
        
        // Cleanup after fade animation completes (2.2s)
        setTimeout(() => {
          if (box.parentNode) {
            box.parentNode.removeChild(box);
          }
        }, 2250);
      }
    };

    // Trigger every 900ms (~1 second)
    setInterval(spawnRandomGridBox, 900);
    spawnRandomGridBox();
  }
});
