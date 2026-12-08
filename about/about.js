// About Page JavaScript
document.addEventListener('DOMContentLoaded', () => {
  // Initialize AOS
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

  // Navbar elevation on scroll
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

  // Live Telemetry Simulation Engine for 3D Dashboard Mockup
  const apexRow = document.getElementById('telemetry-row-apex');
  const nordicRow = document.getElementById('telemetry-row-nordic');
  const nordicDot = document.getElementById('nordic-status-dot');
  const nordicBadge = document.getElementById('nordic-status-badge');

  const zetaRow = document.getElementById('telemetry-row-zeta');
  const zetaDot = document.getElementById('zeta-status-dot');
  const zetaBadge = document.getElementById('zeta-status-badge');

  const asinCounter = document.getElementById('synced-asin-counter');
  const liftTicker = document.getElementById('margin-lift-ticker');
  const timestamp = document.getElementById('telemetry-timestamp');

  if (nordicRow && nordicDot && nordicBadge) {
    let step = 0;
    let asinCount = 3420;
    let marginLift = 18.4;

    setInterval(() => {
      step = (step + 1) % 4;

      if (step === 1) {
        // STEP 1: Nordic Living switches from "Fix Needed" to "Syncing..."
        nordicDot.className = 'w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0';
        nordicBadge.className = 'badge-transition inline-block px-2 py-0.5 rounded text-[9.5px] sm:text-[10px] font-bold bg-amber-100 text-amber-700 border border-amber-300 whitespace-nowrap';
        nordicBadge.innerHTML = '⚡ AI Syncing...';
        nordicRow.className = 'telemetry-row-transition grid grid-cols-12 items-center text-xs p-2 rounded-lg bg-amber-50/50 border border-amber-200 font-mono relative';
        if (timestamp) timestamp.textContent = 'Active resolve...';
      } 
      else if (step === 2) {
        // STEP 2: Nordic Living RECOVERED & PROMOTES TO TOP SPOT (SWAPS WITH ROW 1)!
        asinCount += 1;
        marginLift += 0.5;

        nordicDot.className = 'w-1.5 h-1.5 rounded-full bg-[#03C988] shrink-0';
        nordicBadge.className = 'badge-transition inline-block px-2 py-0.5 rounded text-[9.5px] sm:text-[10px] font-bold bg-emerald-100 text-[#03C988] border border-emerald-300 whitespace-nowrap';
        nordicBadge.innerHTML = '✓ Buy Box Recovered';
        nordicRow.className = 'telemetry-row-transition flash-resolved grid grid-cols-12 items-center text-xs p-2 rounded-lg bg-emerald-50/50 border border-emerald-300 font-mono relative';

        // REALISTIC CARD PROMOTION UP: Dynamically compute the exact distance to slide up
        if (apexRow && nordicRow) {
          const rowOffset = nordicRow.offsetTop - apexRow.offsetTop;
          // Row 2 floats UP into Slot 1
          nordicRow.style.zIndex = '20';
          nordicRow.style.boxShadow = '0 6px 18px -2px rgba(3, 201, 136, 0.28)';
          nordicRow.style.transform = `translateY(-${rowOffset}px)`;

          // Row 1 slides DOWN into Slot 2
          apexRow.style.zIndex = '10';
          apexRow.style.transform = `translateY(${rowOffset}px)`;
        }

        if (asinCounter) {
          asinCounter.textContent = `${asinCount.toLocaleString()} ASINs Synced`;
          asinCounter.classList.add('text-emerald-700', 'bg-emerald-100');
          setTimeout(() => {
            asinCounter.classList.remove('text-emerald-700', 'bg-emerald-100');
          }, 1200);
        }

        if (liftTicker) {
          liftTicker.textContent = `+${marginLift.toFixed(1)}% Lift`;
          liftTicker.classList.add('scale-110');
          setTimeout(() => liftTicker.classList.remove('scale-110'), 800);
        }

        if (timestamp) timestamp.textContent = 'Promoted to #1';
      }
      else if (step === 3) {
        // STEP 3: Zeta Consumer progresses from "In Audit" to "Optimized"
        asinCount += 1;
        if (zetaDot) zetaDot.className = 'w-1.5 h-1.5 rounded-full bg-[#03C988] shrink-0';
        if (zetaBadge) {
          zetaBadge.className = 'badge-transition inline-block px-2 py-0.5 rounded text-[9.5px] sm:text-[10px] font-bold bg-emerald-100 text-[#03C988] border border-emerald-300 whitespace-nowrap';
          zetaBadge.innerHTML = '✓ Optimized';
        }
        if (zetaRow) zetaRow.className = 'telemetry-row-transition flash-resolved grid grid-cols-12 items-center text-xs p-2 rounded-lg bg-emerald-50/40 border border-emerald-200 font-mono';

        if (asinCounter) asinCounter.textContent = `${asinCount.toLocaleString()} ASINs Synced`;
        if (timestamp) timestamp.textContent = 'Queue optimized';
      }
      else if (step === 0) {
        // STEP 0: Gracefully slide cards back to default queue order and reset for next live simulation
        if (apexRow && nordicRow) {
          nordicRow.style.boxShadow = 'none';
          nordicRow.style.transform = 'translateY(0)';
          apexRow.style.transform = 'translateY(0)';
          setTimeout(() => {
            nordicRow.style.zIndex = '1';
            apexRow.style.zIndex = '1';
          }, 600);
        }

        nordicDot.className = 'w-1.5 h-1.5 rounded-full bg-[#FF4D1F] animate-pulse shrink-0';
        nordicBadge.className = 'badge-transition inline-block px-2 py-0.5 rounded text-[9.5px] sm:text-[10px] font-bold bg-[#FF4D1F]/15 text-[#FF4D1F] border border-[#FF4D1F]/30 whitespace-nowrap';
        nordicBadge.innerHTML = 'Fix Needed';
        nordicRow.className = 'telemetry-row-transition grid grid-cols-12 items-center text-xs p-2 rounded-lg bg-red-50/40 border border-red-100 font-mono relative';

        if (zetaDot) zetaDot.className = 'w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0';
        if (zetaBadge) {
          zetaBadge.className = 'badge-transition inline-block px-2 py-0.5 rounded text-[9.5px] sm:text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200 whitespace-nowrap';
          zetaBadge.innerHTML = 'In Audit';
        }
        if (zetaRow) zetaRow.className = 'telemetry-row-transition grid grid-cols-12 items-center text-xs p-2 rounded-lg bg-slate-50/80 border border-slate-100 font-mono';

        if (timestamp) timestamp.textContent = 'Synced just now';
      }
    }, 3200);
  }

  // Section 3: Interactive 3D Mouse Tilt on DATAiLLAM Browser Showcase
  const dataillamStage = document.querySelector('.dataillam-showcase-stage');
  const dataillamFrame = document.querySelector('.dataillam-browser-frame');
  if (dataillamStage && dataillamFrame && window.innerWidth >= 1024) {
    dataillamStage.addEventListener('mousemove', (e) => {
      const rect = dataillamStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      dataillamFrame.style.transform = `rotateY(${-6 + x * 10}deg) rotateX(${3 - y * 8}deg) translateY(-4px)`;
    });
    dataillamStage.addEventListener('mouseleave', () => {
      dataillamFrame.style.transform = 'rotateY(-8deg) rotateX(4deg)';
    });
  }
});
