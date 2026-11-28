/**
 * RG SMART HUB — Shared English Corporate Layout Renderer
 * 11-Page Architecture (Black Primary, Sky Blue Secondary, Orange Accent)
 */
(function () {
  const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const serviceLinks = [
    {
      num: '01',
      href: 'services.html',
      title: 'All Services Overview',
      desc: 'Full service directory, 4-step workflow & pricing model'
    },
    {
      num: '02',
      href: 'lighting-switches.html',
      title: 'Smart Lighting & Touch Switches',
      desc: 'Retrofit glass panels, RGB sync & Alexa/Google voice'
    },
    {
      num: '03',
      href: 'cctv-vdp.html',
      title: 'CCTV Surveillance & VDP',
      desc: 'HD/IP camera mounting, cabling & Video Door Phone setup'
    },
    {
      num: '04',
      href: 'smart-locks.html',
      title: 'Smart Locks & Biometrics',
      desc: 'Wooden, glass & metal door locks + attendance setup'
    },
    {
      num: '05',
      href: 'alarms-sensors.html',
      title: 'Theft, Fire & Gas Safety Alarms',
      desc: 'Motion sensors, smoke detectors & calling alarm panels'
    },
    {
      num: '06',
      href: 'audio-furniture-gps.html',
      title: 'Sound Systems & Vehicle GPS',
      desc: 'In-ceiling speakers, smart furniture & hidden GPS fitting'
    },
    {
      num: '07',
      href: 'interior-hometheater.html#smart-interior',
      title: 'Interior & Custom Furniture Tech',
      desc: 'Concealed interior wiring & motorized furniture setup'
    },
    {
      num: '08',
      href: 'interior-hometheater.html#home-theater',
      title: 'Dolby Atmos Home Theater',
      desc: '4K projection, motorized screens & cinema calibration'
    }
  ];

  const isServicePage = serviceLinks.some((item) => item.href === currentFile);

  const headerTarget = document.getElementById('site-header-mount');
  if (headerTarget) {
    headerTarget.innerHTML = `
      <div class="utility-bar">
        <div class="container utility-inner">
          <div class="utility-left">
            <span class="utility-badge">
              <span class="pulse-dot"></span>
              100% SERVICE-ONLY INSTALLATION SPECIALISTS
            </span>
            <span>Hospital Road, Kishanganj, Bihar (855107)</span>
          </div>
          <div class="utility-right">
            <a class="utility-link" href="tel:+919162970019">
              <span class="mono">+91 9162970019</span>
            </a>
            <a class="utility-link" href="mailto:info@rgsmarthub.in">info@rgsmarthub.in</a>
            <span>Mon–Sat: 9:30 AM – 7:30 PM</span>
          </div>
        </div>
      </div>

      <header class="site-header" id="siteHeader">
        <div class="container header-inner">
          <a href="index.html" class="brand-logo" aria-label="RG SMART HUB Home">
            <div class="brand-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F8FAFC" stroke-width="2">
                <path d="M3 10.5L12 3l9 7.5" stroke="#38BDF8"/>
                <path d="M6 9.5V20h12V9.5" stroke="#F8FAFC"/>
                <circle cx="12" cy="14" r="2.2" fill="#FF5A1F" stroke="none"/>
              </svg>
            </div>
            <div class="brand-text">
              <span class="brand-name">RG SMART HUB</span>
              <span class="brand-sub">Automation, Interiors &amp; Security</span>
            </div>
          </a>

          <nav class="nav-desktop" aria-label="Primary Navigation">
            <div class="nav-item">
              <a href="index.html" class="nav-link ${currentFile === 'index.html' || currentFile === '' ? 'active' : ''}">Home</a>
            </div>

            <div class="nav-item">
              <a href="services.html" class="nav-link ${isServicePage ? 'active' : ''}" aria-haspopup="true">
                Services
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </a>
              <div class="mega-menu" role="menu" style="width:720px;">
                <div class="mega-header">
                  <span class="mega-title">Installation, Interior &amp; Integration Practices</span>
                  <a href="services.html" class="mega-all-link">Explore All Services &rarr;</a>
                </div>
                <div class="mega-grid">
                  ${serviceLinks
                    .map(
                      (s) => `
                    <a href="${s.href}" class="mega-link ${currentFile === s.href ? 'active' : ''}">
                      <span class="mega-num">${s.num}</span>
                      <div>
                        <div class="mega-link-title">${s.title}</div>
                        <div class="mega-link-desc">${s.desc}</div>
                      </div>
                    </a>
                  `
                    )
                    .join('')}
                </div>
              </div>
            </div>

            <div class="nav-item">
              <a href="interior-hometheater.html" class="nav-link ${currentFile === 'interior-hometheater.html' ? 'active' : ''}">Interior &amp; Theater</a>
            </div>

            <div class="nav-item">
              <a href="about.html" class="nav-link ${currentFile === 'about.html' ? 'active' : ''}">About &amp; Process</a>
            </div>

            <div class="nav-item">
              <a href="portfolio.html" class="nav-link ${currentFile === 'portfolio.html' ? 'active' : ''}">Portfolio</a>
            </div>

            <div class="nav-item">
              <a href="contact.html" class="nav-link ${currentFile === 'contact.html' ? 'active' : ''}">Contact</a>
            </div>
          </nav>

          <div class="header-actions">
            <a href="contact.html#survey-form" class="btn btn-orange btn-sm">
              Book Free Survey
              <span class="btn-arrow">&rarr;</span>
            </a>
            <button class="menu-toggle" id="mobileMenuBtn" aria-label="Open menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-drawer-top">
          <div class="brand-text">
            <span class="brand-name">RG SMART HUB</span>
            <span class="brand-sub">Kishanganj, Bihar</span>
          </div>
          <button class="mobile-close" id="mobileCloseBtn" aria-label="Close menu">&times;</button>
        </div>
        <div class="mobile-nav-list">
          <a href="index.html" class="mobile-nav-link ${currentFile === 'index.html' ? 'active' : ''}">01 / Homepage</a>
          <a href="services.html" class="mobile-nav-link ${currentFile === 'services.html' ? 'active' : ''}">02 / Services Overview</a>
          <a href="lighting-switches.html" class="mobile-nav-link sub ${currentFile === 'lighting-switches.html' ? 'active' : ''}">03 / Smart Lighting &amp; Touch Switches</a>
          <a href="cctv-vdp.html" class="mobile-nav-link sub ${currentFile === 'cctv-vdp.html' ? 'active' : ''}">04 / CCTV &amp; Video Door Phone</a>
          <a href="smart-locks.html" class="mobile-nav-link sub ${currentFile === 'smart-locks.html' ? 'active' : ''}">05 / Smart Lock &amp; Biometric</a>
          <a href="alarms-sensors.html" class="mobile-nav-link sub ${currentFile === 'alarms-sensors.html' ? 'active' : ''}">06 / Fire, Theft Alarm &amp; Sensors</a>
          <a href="audio-furniture-gps.html" class="mobile-nav-link sub ${currentFile === 'audio-furniture-gps.html' ? 'active' : ''}">07 / Sound System, Furniture &amp; GPS</a>
          <a href="about.html" class="mobile-nav-link ${currentFile === 'about.html' ? 'active' : ''}">08 / About &amp; Service Process</a>
          <a href="portfolio.html" class="mobile-nav-link ${currentFile === 'portfolio.html' ? 'active' : ''}">09 / Portfolio &amp; Case Studies</a>
          <a href="contact.html" class="mobile-nav-link ${currentFile === 'contact.html' ? 'active' : ''}">10 / Contact &amp; Survey Booking</a>
          <a href="interior-hometheater.html" class="mobile-nav-link ${currentFile === 'interior-hometheater.html' ? 'active' : ''}">11 / Interior, Custom Furniture &amp; Home Theater</a>
        </div>
        <div class="mt-4">
          <a href="contact.html#survey-form" class="btn btn-orange" style="width:100%;">Schedule Free Technical Survey &rarr;</a>
          <a href="tel:+919162970019" class="btn btn-outline mt-2" style="width:100%;">Call +91 9162970019</a>
        </div>
      </div>
    `;
  }

  const footerTarget = document.getElementById('site-footer-mount');
  if (footerTarget) {
    footerTarget.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand-logo mb-2">
                <div class="brand-mark">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F8FAFC" stroke-width="2">
                    <path d="M3 10.5L12 3l9 7.5" stroke="#38BDF8"/>
                    <path d="M6 9.5V20h12V9.5" stroke="#F8FAFC"/>
                    <circle cx="12" cy="14" r="2.2" fill="#FF5A1F" stroke="none"/>
                  </svg>
                </div>
                <div class="brand-text">
                  <span class="brand-name">RG SMART HUB</span>
                  <span class="brand-sub">Your Hardware, Our Precision Setup</span>
                </div>
              </a>
              <p class="text-muted mt-2" style="max-width: 320px; font-size: 0.88rem; line-height: 1.7;">
                100% service-only home automation, CCTV surveillance, biometric access, safety sensors, custom smart furniture, and Dolby Atmos home theater integration specialists.
              </p>
              <div class="mt-3 mono" style="font-size: 0.78rem; color: var(--sky-300);">
                Director: Rahul Sharma
              </div>
            </div>

            <div>
              <div class="footer-heading">Service Practices</div>
              <ul class="footer-links">
                <li><a href="services.html">Services Overview</a></li>
                <li><a href="lighting-switches.html">Smart Lighting &amp; Touch Switches</a></li>
                <li><a href="cctv-vdp.html">CCTV &amp; Video Door Phone</a></li>
                <li><a href="smart-locks.html">Smart Locks &amp; Biometrics</a></li>
                <li><a href="alarms-sensors.html">Fire, Theft &amp; Safety Sensors</a></li>
                <li><a href="audio-furniture-gps.html">Sound Systems, Furniture &amp; GPS</a></li>
                <li><a href="interior-hometheater.html">Interior &amp; Home Theater Solutions</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-heading">Firm &amp; Methodology</div>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About RG SMART HUB</a></li>
                <li><a href="about.html#methodology">5-Step Technical Workflow</a></li>
                <li><a href="portfolio.html">Hallmarked Case Studies</a></li>
                <li><a href="contact.html#survey-form">Book Free Technical Survey</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-heading">Direct Service Desk</div>
              <ul class="footer-links">
                <li style="color: var(--text-silver);">Hospital Road, Kishanganj, Bihar (855107)</li>
                <li><a href="tel:+919162970019" style="color: var(--text-white); font-weight:600;">+91 9162970019</a></li>
                <li><a href="mailto:info@rgsmarthub.in">info@rgsmarthub.in</a></li>
                <li style="color: var(--text-muted);">Mon – Sat: 9:30 AM – 7:30 PM</li>
              </ul>
              <div class="mt-3">
                <a href="https://wa.me/919162970019?text=Hello%20RG%20SMART%20HUB%2C%20I%20would%20like%20to%20schedule%20a%20technical%20site%20survey." target="_blank" rel="noopener" class="btn btn-outline btn-sm">
                  WhatsApp Booking &rarr;
                </a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 RG SMART HUB. All Rights Reserved. | Director: Rahul Sharma</span>
            <span class="mono">KISHANGANJ, BIHAR • 100% SERVICE-ONLY AUTOMATION</span>
          </div>
        </div>
      </footer>
    `;
  }
})();
