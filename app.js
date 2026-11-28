/* ==========================================================================
   Data Analytics Portfolio Logic — Navigation, Carousel, Modals, Scroll & Form
   ========================================================================== */

const SERVICES = [
  {
    title: 'BI & KPI Dashboards',
    icon: 'bar-chart-3',
    description:
      'I design interactive Power BI, Tableau, and Looker dashboards tailored to executive and operational stakeholders. Every metric is backed by clean semantic models, DAX measures, and intuitive drill-through views so teams can track revenue, retention, and unit economics in real time without digging through spreadsheets.',
  },
  {
    title: 'SQL & ETL Data Pipelines',
    icon: 'database',
    description:
      'From messy CSV exports and fragmented SaaS logs to clean star-schema tables, I build automated SQL and Python data pipelines in PostgreSQL, BigQuery, and Snowflake. Standardized validation checks eliminate duplicate records and guarantee single-source-of-truth reporting across departments.',
  },
  {
    title: 'Exploratory & Funnel Analysis',
    icon: 'trending-up',
    description:
      'I uncover why metrics move—not just what changed. Using cohort tracking, A/B hypothesis testing, and conversion funnel diagnostics, I pinpoint drop-off bottlenecks, high-LTV customer segments, and pricing sensitivities that translate directly into measurable product and marketing wins.',
  },
  {
    title: 'Predictive Modeling & Forecasting',
    icon: 'cpu',
    description:
      'Leveraging Python (pandas, scikit-learn, Prophet) and statistical time-series modeling, I build demand forecasts, churn-risk scoring models, and automated anomaly alerts—empowering leadership to anticipate inventory needs, protect recurring revenue, and act before issues escalate.',
  },
];

const PROJECTS = [
  {
    title: 'Revenue & Churn Telemetry',
    category: 'Power BI · SQL',
    image: './assets/images/project-1.png',
    impact: '+18% Net Retention Visibility',
    tools: 'Power BI, DAX, PostgreSQL',
    description:
      'Built an executive MRR waterfall, cohort churn matrix, and automated renewal risk tracker across 120K+ subscription accounts—cutting weekly manual reporting time by 11 hours.',
  },
  {
    title: 'Supply Chain Latency',
    category: 'Python · Snowflake',
    image: './assets/images/project-2.png',
    impact: '-24% Fulfillment Bottlenecks',
    tools: 'Python, Snowflake, dbt',
    description:
      'Analyzed 14M+ warehouse scan events to map regional transit delays via heatmaps and route SLA scorecards, identifying 3 distribution hubs responsible for 62% of late deliveries.',
  },
  {
    title: 'Customer Funnel Cohorts',
    category: 'SQL · Tableau',
    image: './assets/images/project-3.png',
    impact: '+14.6% Trial Conversion',
    tools: 'BigQuery SQL, Tableau',
    description:
      'Segmented 850K onboarding sessions by acquisition channel and activation milestones, pinpointing an onboarding drop-off step whose fix lifted 14-day paid conversion.',
  },
  {
    title: 'Demand Forecasting',
    category: 'Python · Prophet',
    image: './assets/images/project-4.png',
    impact: '94.2% Forecast Accuracy',
    tools: 'Python, Prophet, pandas',
    description:
      'Engineered SKU-level weekly demand forecasts incorporating seasonality, promo spikes, and confidence intervals—reducing stockouts by 19% across peak retail quarters.',
  },
  {
    title: 'SaaS Engagement Metrics',
    category: 'BigQuery · Looker',
    image: './assets/images/project-5.png',
    impact: '3.2× Feature Adoption Lift',
    tools: 'BigQuery, Looker, SQL',
    description:
      'Unified product event telemetry into daily DAU/MAU stickiness curves and power-user feature correlation models, guiding roadmap prioritization for self-serve teams.',
  },
  {
    title: 'Fraud Anomaly Engine',
    category: 'Scikit-Learn · SQL',
    image: './assets/images/project-6.png',
    impact: '41% Faster Risk Triage',
    tools: 'Scikit-Learn, Isolation Forest',
    description:
      'Trained an unsupervised outlier detection pipeline on payment velocity and device signals, surfacing high-risk transaction clusters in near real time with low false positives.',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  initHeaderScroll();
  initMobileMenu();
  initScrollReveal();
  initServicesCarousel();
  initProjectModal();
  initContactForm();
});

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['about', 'services', 'projects']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const onScroll = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    const scrollPos = window.scrollY + 180;
    let activeId = '';
    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) {
        activeId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('is-active', target === activeId);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileNavDrawer');
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    drawer.hidden = !isOpen;
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setOpen(false);
    }
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealIfInOrAboveView = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 60) {
        el.classList.add('is-visible');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px 60px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
  window.addEventListener('scroll', revealIfInOrAboveView, { passive: true });
  revealIfInOrAboveView();
}

function initServicesCarousel() {
  const card = document.getElementById('serviceGlassCard');
  const titleEl = document.getElementById('serviceTitle');
  const descEl = document.getElementById('serviceDesc');
  const badgeEl = document.getElementById('serviceIconBadge');
  const dotsWrap = document.getElementById('serviceDots');
  const prevBtn = document.getElementById('prevServiceBtn');
  const nextBtn = document.getElementById('nextServiceBtn');

  if (!card || !titleEl || !descEl || !badgeEl || !dotsWrap || !prevBtn || !nextBtn) return;

  let activeIndex = 0;

  const renderDots = () => {
    dotsWrap.innerHTML = '';
    SERVICES.forEach((service, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `service-dot${idx === activeIndex ? ' is-active' : ''}`;
      dot.setAttribute('aria-label', `Show ${service.title}`);
      dot.setAttribute('aria-selected', String(idx === activeIndex));
      dot.addEventListener('click', () => goTo(idx));
      dotsWrap.appendChild(dot);
    });
  };

  const goTo = (nextIndex) => {
    const normalized = (nextIndex + SERVICES.length) % SERVICES.length;
    if (normalized === activeIndex) return;
    activeIndex = normalized;

    card.classList.add('is-switching');
    window.setTimeout(() => {
      const current = SERVICES[activeIndex];
      titleEl.textContent = current.title;
      descEl.textContent = current.description;
      badgeEl.innerHTML = `<i data-lucide="${current.icon}"></i>`;
      if (window.lucide) {
        window.lucide.createIcons({ nodes: [badgeEl] });
      }
      renderDots();
      card.classList.remove('is-switching');
    }, 150);
  };

  prevBtn.addEventListener('click', () => goTo(activeIndex - 1));
  nextBtn.addEventListener('click', () => goTo(activeIndex + 1));

  renderDots();
}

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const modalImg = document.getElementById('modalImg');
  const modalCat = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalImpact = document.getElementById('modalImpact');
  const modalTools = document.getElementById('modalTools');
  const modalCta = document.getElementById('modalCta');
  const tiles = document.querySelectorAll('.project-tile');

  if (!modal || !closeBtn) return;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  const openModal = (index) => {
    const item = PROJECTS[index];
    if (!item) return;

    modalImg.src = item.image;
    modalImg.alt = `${item.title} visualization preview`;
    modalCat.textContent = item.category;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.description;
    modalImpact.textContent = item.impact;
    modalTools.textContent = item.tools;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  tiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const idx = Number(tile.dataset.projectIndex);
      openModal(idx);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modalCta?.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  if (!form || !statusEl) return;

  const fields = [
    document.getElementById('contactName'),
    document.getElementById('contactEmail'),
    document.getElementById('contactMessage'),
  ].filter(Boolean);

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      field.classList.remove('is-invalid');
      statusEl.textContent = '';
      statusEl.classList.remove('is-error');
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    let hasError = false;
    if (!name) {
      nameInput.classList.add('is-invalid');
      hasError = true;
    }
    if (!emailValid) {
      emailInput.classList.add('is-invalid');
      hasError = true;
    }
    if (!message) {
      messageInput.classList.add('is-invalid');
      hasError = true;
    }

    if (hasError) {
      statusEl.textContent = 'Please complete all fields with a valid email address.';
      statusEl.classList.add('is-error');
      return;
    }

    statusEl.classList.remove('is-error');
    statusEl.textContent = `Thanks, ${name}! Your analytics inquiry has been received.`;
    form.reset();
  });
}
