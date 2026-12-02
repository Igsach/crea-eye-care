/* =========================================================================
   CREA EYE CARE — SHARED HEADER, FOOTER, AVAILABILITY DEMO & RENDERERS
   ========================================================================= */

(function () {
  const BASE = window.CREA_BASE || "";
  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  const logoSVG = `
    <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M3 16C6.2 10.2 10.8 7.5 16 7.5C21.2 7.5 25.8 10.2 29 16C25.8 21.8 21.2 24.5 16 24.5C10.8 24.5 6.2 21.8 3 16Z" stroke="#FFFFFF" stroke-width="2.2"/>
      <circle cx="16" cy="16" r="4.5" fill="#8CCBF0"/>
      <circle cx="16" cy="16" r="2" fill="#12345A"/>
    </svg>
  `;

  function link(path) {
    return BASE + path;
  }

  function isActive(file) {
    return !BASE && currentFile === file ? "active" : "";
  }

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;
    const c = window.CREA_EYE_DATA.centre;

    mount.innerHTML = `
      <div class="demo-strip">
        DEMONSTRATION WEBSITE — Crea Eye Care is a fictional ophthalmology showcase. All doctors, credentials, services & availability are demo placeholders.
      </div>

      <div class="top-utility">
        <div class="container top-utility-inner">
          <div class="top-utility-left">
            <span class="pill-tag">OPHTHALMOLOGY & VISION CARE DEMO</span>
            <span>🕒 ${c.hours}</span>
          </div>
          <div class="top-utility-right">
            <a href="tel:+912000007200">📞 ${c.phone}</a>
            <a href="https://wa.me/${c.whatsapp}?text=Hello%20Crea%20Eye%20Care%20(Demo)%2C%20I%20would%20like%20to%20enquire%20about%20an%20eye%20consultation." target="_blank" rel="noopener">💬 WhatsApp Enquiry</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="siteHeader">
        <div class="container nav-inner">
          <a href="${link('index.html')}" class="brand" aria-label="Crea Eye Care Home">
            <div class="brand-mark">${logoSVG}</div>
            <div class="brand-text">
              <span class="brand-name">Crea Eye Care</span>
              <span class="brand-sub">Ophthalmology & Vision Centre</span>
            </div>
          </a>

          <nav class="nav-links" aria-label="Main Navigation">
            <div class="nav-item"><a class="nav-link ${isActive('index.html')}" href="${link('index.html')}">Home</a></div>

            <div class="nav-item">
              <a class="nav-link" href="${link('about.html')}">About ▾</a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${isActive('about.html')}" href="${link('about.html')}">About Our Eye Care Centre</a>
                <a class="dropdown-link ${isActive('specialists.html')}" href="${link('specialists.html')}">Eye Specialists Directory</a>
                <a class="dropdown-link ${isActive('patient-journey.html')}" href="${link('patient-journey.html')}">Patient Consultation Journey</a>
                <a class="dropdown-link ${isActive('testimonials.html')}" href="${link('testimonials.html')}">Patient Testimonials</a>
              </div>
            </div>

            <div class="nav-item">
              <a class="nav-link" href="${link('treatments.html')}">Eye Services ▾</a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${isActive('treatments.html')}" href="${link('treatments.html')}">All Eye Treatments (8)</a>
                <a class="dropdown-link" href="${link('treatments/cataract-services.html')}">Cataract Services</a>
                <a class="dropdown-link" href="${link('treatments/lasik-consultation.html')}">LASIK Consultation</a>
                <a class="dropdown-link" href="${link('treatments/retina-care.html')}">Retina Care</a>
                <a class="dropdown-link" href="${link('treatments/glaucoma-services.html')}">Glaucoma Services</a>
                <a class="dropdown-link" href="${link('treatments/paediatric-eye-care.html')}">Paediatric Eye Care</a>
                <a class="dropdown-link" href="${link('treatments/cornea-services.html')}">Cornea Services</a>
                <a class="dropdown-link ${isActive('examinations.html')}" href="${link('examinations.html')}">Eye Examination Services</a>
              </div>
            </div>

            <div class="nav-item">
              <a class="nav-link" href="${link('technology.html')}">Technology ▾</a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${isActive('technology.html')}" href="${link('technology.html')}">Diagnostic Technology</a>
                <a class="dropdown-link ${isActive('facilities.html')}" href="${link('facilities.html')}">Equipment & Facilities</a>
              </div>
            </div>

            <div class="nav-item">
              <a class="nav-link" href="${link('blog.html')}">Resources ▾</a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${isActive('blog.html')}" href="${link('blog.html')}">Eye Health Blog</a>
                <a class="dropdown-link ${isActive('faq.html')}" href="${link('faq.html')}">Frequently Asked Questions</a>
              </div>
            </div>

            <div class="nav-item"><a class="nav-link ${isActive('contact.html')}" href="${link('contact.html')}">Contact</a></div>
          </nav>

          <div class="nav-actions">
            <a href="${link('specialists.html')}" class="btn btn-outline btn-sm">Specialists</a>
            <a href="${link('appointments.html')}" class="btn btn-primary btn-sm">Book Consultation</a>
            <button type="button" class="mobile-toggle" id="mobileMenuOpen" aria-label="Open navigation menu">☰</button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-drawer-panel">
          <div class="mobile-drawer-header">
            <strong>Crea Eye Care (Demo)</strong>
            <button type="button" class="btn btn-sm btn-outline" id="mobileMenuClose" aria-label="Close menu">✕</button>
          </div>
          <a class="mobile-nav-link" href="${link('index.html')}">Home</a>
          <div class="mobile-section-label">Centre & Specialists</div>
          <a class="mobile-nav-link" href="${link('about.html')}">About Our Eye Care Centre</a>
          <a class="mobile-nav-link" href="${link('specialists.html')}">Eye Specialists</a>
          <a class="mobile-nav-link" href="${link('patient-journey.html')}">Patient Journey</a>
          <a class="mobile-nav-link" href="${link('testimonials.html')}">Patient Testimonials</a>
          <div class="mobile-section-label">Treatments & Diagnostics</div>
          <a class="mobile-nav-link" href="${link('treatments.html')}">Eye Treatments (All 8)</a>
          <a class="mobile-nav-link" href="${link('examinations.html')}">Eye Examination Services</a>
          <a class="mobile-nav-link" href="${link('technology.html')}">Diagnostic Technology</a>
          <a class="mobile-nav-link" href="${link('facilities.html')}">Equipment & Facilities</a>
          <div class="mobile-section-label">Patient Resources</div>
          <a class="mobile-nav-link" href="${link('appointments.html')}">Appointment Booking</a>
          <a class="mobile-nav-link" href="${link('blog.html')}">Eye Health Blog</a>
          <a class="mobile-nav-link" href="${link('faq.html')}">FAQ</a>
          <a class="mobile-nav-link" href="${link('contact.html')}">Contact & Location</a>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    const c = window.CREA_EYE_DATA.centre;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="${link('index.html')}" class="brand" style="margin-bottom:14px;">
                <div class="brand-mark">${logoSVG}</div>
                <div class="brand-text">
                  <span class="brand-name" style="color:#FFFFFF;">Crea Eye Care</span>
                  <span class="brand-sub" style="color:#8CCBF0;">Specialized Ophthalmology Demo</span>
                </div>
              </a>
              <p style="font-size:0.9rem; line-height:1.7; margin-bottom:16px;">
                ${c.tagline} A calm, precision-focused ophthalmology and vision care centre showcase built with clearly labelled demonstration profiles.
              </p>
              <a href="${link('appointments.html')}" class="btn btn-teal btn-sm">Book an Eye Consultation</a>
            </div>

            <div>
              <h4>Eye Treatments</h4>
              <div class="footer-links">
                <a href="${link('treatments/cataract-services.html')}">Cataract Services</a>
                <a href="${link('treatments/lasik-consultation.html')}">LASIK Consultation</a>
                <a href="${link('treatments/retina-care.html')}">Retina Care</a>
                <a href="${link('treatments/glaucoma-services.html')}">Glaucoma Services</a>
                <a href="${link('treatments/paediatric-eye-care.html')}">Paediatric Eye Care</a>
                <a href="${link('treatments/cornea-services.html')}">Cornea Services</a>
                <a href="${link('treatments/general-eye-checkup.html')}">General Eye Checkup</a>
                <a href="${link('treatments/comprehensive-eye-examination.html')}">Comprehensive Eye Exam</a>
              </div>
            </div>

            <div>
              <h4>Centre & Diagnostics</h4>
              <div class="footer-links">
                <a href="${link('about.html')}">About Our Centre</a>
                <a href="${link('specialists.html')}">Eye Specialists</a>
                <a href="${link('examinations.html')}">Eye Examination Services</a>
                <a href="${link('technology.html')}">Diagnostic Technology</a>
                <a href="${link('facilities.html')}">Equipment & Facilities</a>
                <a href="${link('patient-journey.html')}">Patient Journey</a>
              </div>
            </div>

            <div>
              <h4>Patient Support</h4>
              <div class="footer-links">
                <a href="${link('appointments.html')}">Appointment Booking</a>
                <a href="${link('testimonials.html')}">Patient Testimonials</a>
                <a href="${link('blog.html')}">Eye Health Blog</a>
                <a href="${link('faq.html')}">Frequently Asked Questions</a>
                <a href="${link('contact.html')}">Contact & Location</a>
                <span style="margin-top:6px;">📍 ${c.address}</span>
                <span>📞 ${c.phone}</span>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2026 Crea Eye Care (Fictional Demonstration Website). All Rights Reserved.</span>
            <span>Demo Content Only • Not Medical Advice</span>
          </div>
        </div>
      </footer>

      <a class="whatsapp-float" href="https://wa.me/${c.whatsapp}?text=Hello%20Crea%20Eye%20Care%20(Demo)%2C%20I%20would%20like%20to%20book%20an%20eye%20consultation." target="_blank" rel="noopener" aria-label="WhatsApp Eye Consultation Enquiry">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.88 9.88 0 0 1-1.52-5.24c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.85 9.85 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
        <span>WhatsApp Enquiry</span>
      </a>

      <div class="mobile-sticky-cta">
        <a href="${link('appointments.html')}" class="btn btn-primary btn-sm">📅 Book Consultation</a>
        <a href="https://wa.me/${c.whatsapp}?text=Hello%20Crea%20Eye%20Care%20(Demo)" target="_blank" rel="noopener" class="btn btn-teal btn-sm">💬 WhatsApp</a>
      </div>
    `;
  }

  function initGlobalUI() {
    const header = document.getElementById("siteHeader");
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 12);
    });

    const drawer = document.getElementById("mobileDrawer");
    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const setOpen = (state) => {
      if (!drawer) return;
      drawer.classList.toggle("open", state);
      drawer.setAttribute("aria-hidden", String(!state));
    };
    if (openBtn) openBtn.addEventListener("click", () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    if (drawer) drawer.addEventListener("click", (e) => { if (e.target === drawer) setOpen(false); });
  }

  window.bindAccordions = function (root = document) {
    root.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion-item");
        const panel = item.querySelector(".accordion-panel");
        const isOpen = item.classList.contains("open");
        root.querySelectorAll(".accordion-item.open").forEach((el) => {
          el.classList.remove("open");
          el.querySelector(".accordion-panel").style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("open");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  };

  // Shared Renderer for Individual Eye Treatment Pages
  window.renderTreatmentPage = function (treatmentId) {
    const mount = document.getElementById("treatmentDetailMount");
    if (!mount) return;
    const D = window.CREA_EYE_DATA;
    const tr = D.treatments.find((t) => t.id === treatmentId) || D.treatments[0];
    const doc = D.specialists.find((s) => s.id === tr.specialistId) || D.specialists[0];

    document.title = `${tr.name} | Crea Eye Care (Demo)`;

    mount.innerHTML = `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb">
            <a href="${link('index.html')}">Home</a> /
            <a href="${link('treatments.html')}">Eye Treatments</a> /
            <span>${tr.name}</span>
          </div>
          <span class="eyebrow demo">Demonstration Clinical Service Overview</span>
          <h1>${tr.icon} ${tr.name}</h1>
          <p>${tr.short}</p>
        </div>
      </section>

      <section class="section">
        <div class="container split">
          <div>
            <span class="eyebrow">Service Overview</span>
            <h2 style="margin-bottom:14px;">About ${tr.name}</h2>
            <p style="color:var(--text-muted); margin-bottom:20px;">${tr.overview}</p>
            <div class="alert-box info" style="margin-bottom:22px;">
              <strong>Clinical Transparency Note:</strong> Individual suitability and outcomes depend on thorough ophthalmic examination. No specific visual outcomes are guaranteed.
            </div>
            <div style="display:flex; gap:12px; flex-wrap:wrap;">
              <a href="${link('appointments.html')}?service=${tr.id}&doctor=${doc.id}" class="btn btn-primary">Book ${tr.name} Consultation</a>
              <a href="${link('treatments.html')}" class="btn btn-outline">View All Eye Treatments</a>
            </div>
          </div>
          <div class="split-image">
            <img src="${tr.img}" alt="${tr.name} at Crea Eye Care Demo" loading="lazy" />
          </div>
        </div>
      </section>

      <section class="section section-soft">
        <div class="container grid-2">
          <div class="card">
            <span class="eyebrow teal">Step-by-Step Clinical Flow</span>
            <h3 style="font-size:1.35rem; margin-bottom:10px;">Examination Process</h3>
            <ul class="check-list" style="margin-bottom:0;">
              ${tr.process.map((step) => `<li>${step}</li>`).join("")}
            </ul>
          </div>

          <div class="card">
            <span class="eyebrow sky">Diagnostic Precision</span>
            <h3 style="font-size:1.35rem; margin-bottom:10px;">Technology Used (Demo Specs)</h3>
            <ul class="check-list" style="margin-bottom:18px;">
              ${tr.technology.map((tech) => `<li>${tech}</li>`).join("")}
            </ul>
            <a href="${link('technology.html')}" class="btn btn-outline btn-sm">Explore Diagnostic Technology →</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container split" style="align-items:start;">
          <div class="card" style="background:var(--light-blue); border-color:#BFDBFE;">
            <span class="eyebrow">Before Your Visit</span>
            <h3 style="font-size:1.35rem; margin-bottom:10px;">Verified Patient Preparation Guidance</h3>
            <ul class="check-list" style="margin-bottom:0;">
              ${tr.preparation.map((prep) => `<li>${prep}</li>`).join("")}
            </ul>
          </div>

          <div class="card card-media">
            <div class="card-media-img"><img src="${doc.img}" alt="${doc.name}" loading="lazy" /></div>
            <div class="card-media-body">
              <span class="eyebrow demo" style="width:fit-content;">Relevant Specialist (Fictional Demo)</span>
              <h3>${doc.name}</h3>
              <p style="color:var(--royal); font-weight:600; font-size:0.88rem; margin-bottom:6px;">${doc.qualification}</p>
              <p style="font-size:0.9rem; margin-bottom:14px;">🕒 ${doc.schedule}</p>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <a href="${link('doctor-profile.html')}?id=${doc.id}" class="btn btn-outline btn-sm">Doctor Profile</a>
                <a href="${link('appointments.html')}?service=${tr.id}&doctor=${doc.id}" class="btn btn-primary btn-sm">Request Visit</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-soft">
        <div class="container" style="max-width:860px;">
          <div class="section-header center">
            <span class="eyebrow">Patient Questions</span>
            <h2>${tr.name} — Frequently Asked Questions</h2>
          </div>
          <div class="accordion">
            ${tr.faqs.map((f) => `
              <div class="accordion-item">
                <button type="button" class="accordion-trigger">
                  <span>${f.q}</span><span class="accordion-icon">+</span>
                </button>
                <div class="accordion-panel"><div class="accordion-body">${f.a}</div></div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;

    window.bindAccordions(mount);
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initGlobalUI();
    window.bindAccordions(document);
  });
})();
