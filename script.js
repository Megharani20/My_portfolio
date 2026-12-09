/**
 * Megharani Devadiga - Portfolio Interactive Scripts
 * Adheres to modern web guidance (native <dialog>, accessible controls, light dismiss)
 */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. Theme Management (Dark / Light Mode)
  // ------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  // Default to Dark Mode unless explicitly set to Light
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
  } else {
    htmlElement.setAttribute('data-theme', 'dark');
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    showToast(`Switched to ${newTheme} mode`);
  });

  // ------------------------------------------------------------------------
  // 2. Mobile Navigation Toggle
  // ------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      mobileNav.hidden = isExpanded;
    });

    // Close mobile nav when clicking a link
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. Recruiter 30s Cheat Sheet Dialog
  // ------------------------------------------------------------------------
  const recruiterDialog = document.getElementById('recruiter-dialog');
  const recruiterSheetBtn = document.getElementById('recruiter-sheet-btn');
  const recruiterHeroBtn = document.getElementById('open-recruiter-modal-hero');
  const closeRecruiterDialogBtn = document.getElementById('close-recruiter-dialog-btn');

  function openRecruiterModal() {
    if (recruiterDialog && typeof recruiterDialog.showModal === 'function') {
      recruiterDialog.showModal();
    }
  }

  if (recruiterSheetBtn) recruiterSheetBtn.addEventListener('click', openRecruiterModal);
  if (recruiterHeroBtn) recruiterHeroBtn.addEventListener('click', openRecruiterModal);
  if (closeRecruiterDialogBtn) {
    closeRecruiterDialogBtn.addEventListener('click', () => {
      recruiterDialog.close();
    });
  }

  // ------------------------------------------------------------------------
  // 4. Project Deep-Dive Modal & Data
  // ------------------------------------------------------------------------
  const projectDialog = document.getElementById('project-dialog');
  const closeProjectDialogBtn = document.getElementById('close-project-dialog-btn');
  const projectDialogTitle = document.getElementById('project-dialog-title');
  const projectDialogPill = document.getElementById('project-dialog-pill');
  const projectDialogContent = document.getElementById('project-dialog-content');

  const projectDetailsMap = {
    'hms': {
      title: 'Healthcare ERP & Clinical Workflow Suite',
      pill: 'Production Enterprise System',
      description: 'A modular, high-reliability Hospital Information & Management System (PeopleHIMS) built to coordinate real-time patient care, physician appointments, shift management, and pharmacy stock balance.',
      highlights: [
        'Reception & Patient Token Queue: Engineered dynamic live queue display with Pinia store, supporting fast token calling and doctor assignment.',
        'Sales Invoicing & Surgical Billing: Architected Python Frappe backend REST APIs handling multi-tier invoice breakdowns, insurance (TPA) calculations, and tax summaries.',
        'Stock Balance & Pharmacy Tracking: Implemented real-time item availability queries, batch tracking, and inventory reconciliations on MariaDB.',
        'Design System Adoption: Built reusable Frappe UI and Bootstrap form controls and data tables, eliminating UI discrepancies across 10+ departmental screens.'
      ],
      techStack: 'Vue.js 3, TypeScript, Python, Frappe Framework, MariaDB, Pinia, REST APIs, Linux VPS Deployment'
    },
    'worktrack': {
      title: 'WorkTrack — Activity & Workflow Telemetry',
      pill: 'Automation & Agent Telemetry',
      description: 'A robust internal monitoring and developer workflow tracking tool that records productivity heartbeats, project check-ins, and activity logs without intrusive surveillance or heavy SaaS subscriptions.',
      highlights: [
        'Lightweight Background Worker: Python daemon tracking system metrics and task progress with low memory footprint (<20MB).',
        'Secure Remote Tunnels: Integrated Cloudflare Tunnel infrastructure to transmit status reports securely without opening public inbound router ports.',
        'Real-time Dashboard: Clean reporting interface displaying team activities, timestamp logs, and automated work session recaps.'
      ],
      techStack: 'Python 3, SQLite / MySQL, Cloudflare Tunnels, REST APIs, Linux Daemon, Shell Scripts'
    },
    'events': {
      title: 'Event Organizer Booking Platform',
      pill: 'Full-Stack Marketplace',
      description: 'A full-scale booking web application designed to connect individuals and corporate clients with verified event planners, caterers, and venues.',
      highlights: [
        'Tri-Portal Architecture: Dedicated user journeys for Event Attendees, Corporate Clients, and Registered Event Organizers.',
        'Normalized Database Design: Designed a 3NF relational MySQL schema handling concurrent booking schedules, conflict prevention, and invoice generation.',
        'Review & Rating Engine: Transparent customer feedback mechanism to incentivize quality vendor service and bolster platform trustworthiness.'
      ],
      techStack: 'HTML5, CSS3, JavaScript, PHP, MySQL, Apache Web Server, Responsive UI'
    },
    'design-system': {
      title: 'Enterprise UI Component System & Tokens',
      pill: 'Design Systems & UI/UX',
      description: 'A centralized UI component architecture bridging design tokens in Figma with production Vue.js components, ensuring consistency across high-complexity administrative dashboards.',
      highlights: [
        'Figma to Code Pipeline: Formulated atomic design guidelines (colors, typography scales, spacing tokens) and mapped them directly into CSS Custom Properties.',
        '40% Less Redundant CSS: Replaced fragmented ad-hoc styles with standardized table grids, modal popovers, form controls, and status pills.',
        'Accessibility (WCAG 2.1 AA): Ensured focus rings, semantic landmark structures, ARIA tags, and keyboard navigable menus were standard out of the box.'
      ],
      techStack: 'Figma, Vue.js, Frappe UI, Bootstrap, CSS Custom Properties, TypeScript'
    }
  };

  document.querySelectorAll('.view-project-details').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const projectId = btn.getAttribute('data-project');
      const projectData = projectDetailsMap[projectId];

      if (projectData && projectDialog) {
        projectDialogTitle.textContent = projectData.title;
        projectDialogPill.textContent = projectData.pill;
        
        let highlightsHtml = projectData.highlights.map(h => `<li>${h}</li>`).join('');

        projectDialogContent.innerHTML = `
          <p class="project-modal-desc">${projectData.description}</p>
          
          <div class="project-modal-block">
            <h4>Key Architectural Achievements</h4>
            <ul class="project-modal-list">
              ${highlightsHtml}
            </ul>
          </div>

          <div class="project-modal-block">
            <h4>Technologies & Frameworks</h4>
            <div class="recruiter-stack-tags">
              ${projectData.techStack.split(', ').map(t => `<span class="tag tag-primary">${t}</span>`).join('')}
            </div>
          </div>
        `;

        projectDialog.showModal();
      }
    });
  });

  if (closeProjectDialogBtn) {
    closeProjectDialogBtn.addEventListener('click', () => {
      projectDialog.close();
    });
  }

  // ------------------------------------------------------------------------
  // 5. Modern Web Guidance Compliant Dialog Fallback
  // (Checks click coordinate boundary for browsers without native closedby support)
  // ------------------------------------------------------------------------
  [recruiterDialog, projectDialog].forEach(dlg => {
    if (!dlg) return;

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dlg.addEventListener('click', (event) => {
        if (event.target !== dlg) return;
        const rect = dlg.getBoundingClientRect();
        const isDialogContent = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );
        if (isDialogContent) return;
        dlg.close();
      });
    }
  });

  // ------------------------------------------------------------------------
  // 6. Project Category Filter
  // ------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ------------------------------------------------------------------------
  // 7. Copy to Clipboard Functionality
  // ------------------------------------------------------------------------
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', async (e) => {
      e.preventDefault();
      const textToCopy = el.getAttribute('data-copy');
      
      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`Copied: ${textToCopy}`);
      } catch (err) {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`Copied: ${textToCopy}`);
      }
    });
  });

  // ------------------------------------------------------------------------
  // 8. Toast Notification Utility
  // ------------------------------------------------------------------------
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode === container) {
        container.removeChild(toast);
      }
    }, 3200);
  }

  // ------------------------------------------------------------------------
  // 9. Quick Contact Form
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const message = document.getElementById('contact-message').value;

      const subject = encodeURIComponent(`Opportunity Inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Megharani,\n\n${message}\n\nBest regards,\n${name}\n${email}`);
      
      window.location.href = `mailto:megharanipd@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email client...');
    });
  }

  // ------------------------------------------------------------------------
  // 10. Scroll to Top Floating Button
  // ------------------------------------------------------------------------
  const scrollToTopBtn = document.getElementById('scroll-to-top');
  if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollToTopBtn.hidden = false;
      } else {
        scrollToTopBtn.hidden = true;
      }
    });

    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ------------------------------------------------------------------------
  // 11. Dynamic Year Update
  // ------------------------------------------------------------------------
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
