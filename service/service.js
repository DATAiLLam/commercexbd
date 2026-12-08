// Service Page JavaScript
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

  // FAQ Accordion Toggle
  const faqToggles = document.querySelectorAll('.faq-toggle');
  faqToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const icon = item.querySelector('.faq-icon');
      const isOpen = !answer.classList.contains('hidden');

      // Close all open FAQs for clean single-accordion behavior
      document.querySelectorAll('.faq-item').forEach((other) => {
        const otherAnswer = other.querySelector('.faq-answer');
        const otherIcon = other.querySelector('.faq-icon');
        if (otherAnswer) otherAnswer.classList.add('hidden');
        if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        other.classList.remove('active');
      });

      // Toggle clicked item
      if (!isOpen) {
        answer.classList.remove('hidden');
        if (icon) icon.style.transform = 'rotate(90deg)';
        item.classList.add('active');
      }
    });
  });

  // Interactive 3D Parallax Script for Service Hero Carousel (Tablet & Desktop)
  const serviceHeroStage = document.getElementById('service-hero-stage');
  const serviceCarouselCarrier = document.getElementById('service-carousel-carrier');

  if (serviceHeroStage && serviceCarouselCarrier && window.innerWidth >= 640) {
    serviceHeroStage.addEventListener('mousemove', (e) => {
      const rect = serviceHeroStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      // Subtle fluid 3D responsive depth matching device aspect
      serviceCarouselCarrier.style.transform = `rotate(${-11 + x * 3}deg) skewX(${3.5 - y * 2}deg) rotateX(${10 - y * 4}deg) translateY(${y * 12}px)`;
    });

    serviceHeroStage.addEventListener('mouseleave', () => {
      serviceCarouselCarrier.style.transform = 'rotate(-11deg) skewX(3.5deg) rotateX(10deg) translateY(0px)';
    });
  }
});

// ========================================================
// SECTION 2: INTERACTIVE ENGAGEMENT DOSSIER LOGIC
// ========================================================
const tierData = {
  1: {
    code: "DOC // COMMERCEX-SOLUTION-01",
    status: "DIAGNOSTIC STAGE",
    category: "SOLUTION 1 • DIAGNOSIS",
    title: "CommerceX Opportunity Audit",
    subtitle: "Understand the opportunity before committing to a larger engagement.",
    desc: "A structured diagnostic that reviews agreed areas of the e-commerce business, validates relevant issues, and produces a prioritized action plan.",
    deliverables: [
      "Review of agreed catalog and operational indicators.",
      "Prioritized list of validated issues and potential opportunities.",
      "Assessment of severity, confidence, and implementation effort.",
      "Recommendations for corrective action.",
      "A proposed 60–90-day optimization roadmap.",
      "Findings presentation and discussion."
    ],
    fit: "Brands seeking clarity on where to focus their next optimization effort.",
    fitColor: "green",
    type: "Structured Diagnostic",
    cadence: "Proposed 60–90-Day Roadmap",
    ctaText: "Request an Opportunity Audit"
  },
  2: {
    code: "DOC // COMMERCEX-SOLUTION-02",
    status: "OPTIMIZATION STAGE",
    category: "SOLUTION 2 • CORE RETAINER",
    title: "CommerceX Growth Optimization",
    subtitle: "Turn identified opportunities into practical improvements.",
    desc: "An ongoing engagement for brands that need support implementing and monitoring an agreed set of catalog and operational improvements.",
    deliverables: [
      "Periodic review and prioritization of relevant issues.",
      "Catalog and content corrections within the agreed scope.",
      "Retail-readiness and availability issue tracking.",
      "Coordination of approved corrective actions.",
      "Monthly progress reporting.",
      "A rolling optimization roadmap."
    ],
    fit: "Established brands with identifiable, manageable improvement opportunities.",
    fitColor: "coral",
    type: "Core Ongoing Retainer",
    cadence: "Monthly Reporting & Rolling Roadmap",
    ctaText: "Discuss Growth Optimization"
  },
  3: {
    code: "DOC // COMMERCEX-SOLUTION-03",
    status: "STRATEGIC EXECUTION",
    category: "SOLUTION 3 • BROADER PROGRAM",
    title: "CommerceX Enterprise Optimization",
    subtitle: "A broader optimization program for complex marketplace operations.",
    desc: "A customized engagement for brands that need coordinated support across larger catalogs, multiple workstreams, or more demanding operational requirements.",
    deliverables: [
      "Expanded diagnostic and prioritization.",
      "Multiple agreed catalog and operational workstreams.",
      "Cross-functional coordination.",
      "More extensive progress and performance reporting.",
      "Monthly operational reviews.",
      "Quarterly strategic reviews."
    ],
    fit: "Brands with larger catalogs or more complex optimization requirements.",
    fitColor: "slate",
    type: "Customized Enterprise Program",
    cadence: "Monthly & Quarterly Strategic Reviews",
    ctaText: "Discuss an Enterprise Engagement"
  }
};

function selectTier(tierNum) {
  // Update Tab Styles
  [1, 2, 3].forEach((n) => {
    const tab = document.getElementById(`tab-tier-${n}`);
    if (tab) {
      if (n === tierNum) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    }
  });

  // Smooth fade transition
  const panel = document.getElementById('dossier-content-panel');
  if (panel) {
    panel.classList.add('fading');
  }

  setTimeout(() => {
    const d = tierData[tierNum];
    if (!d) return;

    const codeEl = document.getElementById('dossier-code');
    const statusEl = document.getElementById('dossier-status');
    const catEl = document.getElementById('dossier-category');
    const titleEl = document.getElementById('dossier-title');
    const subtitleEl = document.getElementById('dossier-subtitle');
    const descEl = document.getElementById('dossier-desc');
    const deliverablesEl = document.getElementById('dossier-deliverables');
    const fitEl = document.getElementById('dossier-fit');
    const typeEl = document.getElementById('dossier-type');
    const cadenceEl = document.getElementById('dossier-cadence');
    const ctaTextEl = document.getElementById('dossier-cta-text');

    if (codeEl) codeEl.innerText = d.code;
    if (statusEl) statusEl.innerText = d.status;
    if (catEl) catEl.innerText = d.category;
    
    // Clean Title with signature Red Abril Fatface X
    if (titleEl) {
      const suffix = d.title.replace('CommerceX ', '');
      titleEl.innerHTML = `Commerce<span style="font-family:'Abril Fatface',cursive,serif; color:#cc0000; font-size:1.1em;" class="inline-block font-normal">X</span> ${suffix}`;
    }
    
    if (subtitleEl) subtitleEl.innerText = d.subtitle;
    if (descEl) descEl.innerText = d.desc;

    // Deliverables List with appropriate check badge
    if (deliverablesEl) {
      const checkBadge = tierNum === 2 
        ? '<span class="w-4 h-4 rounded-full bg-rose-50 text-[#FF4D1F] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">✓</span>'
        : (tierNum === 1 
            ? '<span class="w-4 h-4 rounded-full bg-emerald-50 text-[#03C988] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">✓</span>' 
            : '<span class="w-4 h-4 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">✓</span>');

      deliverablesEl.innerHTML = d.deliverables.map(item => `
        <li class="flex items-start gap-2.5">
          ${checkBadge}
          <span class="text-[13px] text-slate-700 leading-snug">${item}</span>
        </li>
      `).join('');
    }

    // Fit Matrix Cells
    if (fitEl) {
      fitEl.innerText = d.fit;
      fitEl.className = `fit-matrix-value ${d.fitColor}`;
    }
    if (typeEl) typeEl.innerText = d.type;
    if (cadenceEl) cadenceEl.innerText = d.cadence;
    if (ctaTextEl) ctaTextEl.innerText = d.ctaText;

    if (panel) {
      panel.classList.remove('fading');
    }
  }, 160);
}

// Attach globally
window.selectTier = selectTier;
