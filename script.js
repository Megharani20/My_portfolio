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
    'smartbiz': {
      title: 'SmartBiz — Full-Stack Business Management Platform',
      pill: 'Full-Stack SMB Platform',
      description: 'A full-stack SMB management application with a layered Node.js/Express backend (routes → middleware → controllers → services) and a responsive React 19 + TypeScript frontend.',
      highlights: [
        'PostgreSQL & Prisma 8 Schema: Designed relational schemas and migrations for Customers, Leads, Bookings, Invoices, Expenses, and Users.',
        'Security & Validation: Implemented JWT authentication (bcryptjs), role-based access control middleware, and schema-driven request validation with Zod.',
        'Interactive Analytics: Built data visualizations and dashboards with Recharts, protected client-side routing, and Axios interceptors for session management.'
      ],
      techStack: 'React 19, TypeScript, Node.js, Express 5, PostgreSQL, Prisma 8, Zod, JWT, Recharts',
      repoUrl: 'https://github.com/Megharani20/Smart_biz'
    },
    'worktrack': {
      title: 'WorkTrack AI — Developer Activity Tracker & ERP Sync Agent',
      pill: 'AI & ERP Automation',
      description: 'A privacy-first, local-first agent that reconstructs daily and weekly work reports from AI chat history, Git commit logs, and local file changes, grouping them into Completed, In Progress, and Investigated tasks.',
      highlights: [
        'Privacy-First Architecture: Added a first-time setup wizard and backend-enforced permission gate so no data is accessed and no network calls are made without user consent.',
        'Vue 3 + FastAPI Dashboard: Built a responsive Vue 3 + Tailwind CSS review dashboard on FastAPI with editable task cards, edit-locking to protect manual notes, and exports to Excel, PDF, and Markdown.',
        'ERPNext/Frappe Sync: Automated task sync to ERPNext/Frappe through REST APIs with timeline estimation and task completion; packaged with startup scripts for Linux, macOS, and Windows.'
      ],
      techStack: 'Python, FastAPI, SQLite, Vue 3, Tailwind CSS, Frappe/ERPNext REST API',
      repoUrl: 'https://github.com/Megharani20/TaskgenerationAIAgent'
    },
    'expense-tracker': {
      title: 'Expense & Savings Tracker — Offline-First Mobile App',
      pill: 'Mobile App (React Native)',
      description: 'An offline-first mobile application for fast expense logging across categories (Needs, Wants, Savings) and payment methods (UPI, Card, Cash, NetBanking, Wallet) with a live monthly budget tracker.',
      highlights: [
        'Smart Reminders & Deep-Linking: Integrated scheduled daily notifications that remind users to log expenses and deep-link directly into the Add Expense screen.',
        'Weekly Analytics & 50/30/20 Breakdown: Built a Mon–Sun spending chart, peak-day detection, week-over-week comparison, and daily remaining allowance.',
        'AI Savings Tips & Android Build: Implemented a rule-based overspending detector with optional Gemini 2.5 Flash savings tips; built the installable Android APK with Expo EAS Build.'
      ],
      techStack: 'React Native, Expo, TypeScript, AsyncStorage, Gemini 2.5 Flash, Expo EAS Build',
      repoUrl: 'https://github.com/Megharani20/ExpenseTracker'
    },
    'hms': {
      title: 'Healthcare ERP & Clinical Workflow Suite',
      pill: 'Production Enterprise System',
      description: 'A modular Hospital Information & Management System built in production at Karthika Consulting & Solutions to coordinate patient care, physician appointments, shift management, and billing.',
      highlights: [
        'Vue.js & TypeScript Interfaces: Translated Figma prototypes into responsive, accessible production components using Frappe UI and Bootstrap.',
        'Python Frappe REST APIs: Architected backend workflows and RESTful endpoints to automate internal processes and reduce manual data-entry overhead.',
        'Linux VPS & Docker Deployment: Deployed applications on Linux VPS servers with streamlined release/rollback workflows and Docker containerization.'
      ],
      techStack: 'Vue.js, TypeScript, Python, Frappe Framework, MariaDB, REST APIs, Docker, Linux VPS'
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
        let repoHtml = projectData.repoUrl
          ? `<div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid var(--border-subtle);">
               <a href="${projectData.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                 View Source on GitHub ↗
               </a>
             </div>`
          : '';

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
          ${repoHtml}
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
