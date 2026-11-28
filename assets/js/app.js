/**
 * RG SMART HUB — Interactive Behavior, Case Switcher & Survey Engine
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky header scroll state
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 24) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileClose = document.getElementById('mobileCloseBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  }
  if (mobileClose && mobileDrawer) {
    mobileClose.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }

  // 3. Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // 4. Case Study Interactive Switcher (Homepage Distinct Section 4)
  const tabBtns = document.querySelectorAll('.case-tab-btn');
  const spotlights = document.querySelectorAll('.case-spotlight');
  if (tabBtns.length && spotlights.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-case');
        tabBtns.forEach((b) => b.classList.remove('active'));
        spotlights.forEach((s) => s.classList.remove('active'));
        btn.classList.add('active');
        const match = document.getElementById(target);
        if (match) match.classList.add('active');
      });
    });
  }

  // 5. FAQ Accordions
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const panel = item.querySelector('.faq-panel');
      const isOpen = item.classList.contains('open');

      const parentList = item.closest('.faq-list');
      if (parentList) {
        parentList.querySelectorAll('.faq-item.open').forEach((openItem) => {
          if (openItem !== item) {
            openItem.classList.remove('open');
            openItem.querySelector('.faq-panel').style.maxHeight = null;
          }
        });
      }

      if (isOpen) {
        item.classList.remove('open');
        panel.style.maxHeight = null;
      } else {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // 6. Checkbox Tile Active Visual State
  document.querySelectorAll('.checkbox-tile input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      const tile = checkbox.closest('.checkbox-tile');
      if (tile) tile.classList.toggle('selected', checkbox.checked);
    });
  });

  // 7. Site Survey Booking Form (Page 10)
  const surveyForm = document.getElementById('technicalSurveyForm');
  const feedbackBox = document.getElementById('surveyFeedback');

  if (surveyForm && feedbackBox) {
    surveyForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phoneNumber').value.trim();
      const address = document.getElementById('siteAddress').value.trim();
      const propertyType = document.getElementById('propertyType').value;
      const slot = document.getElementById('preferredSlot').value.trim();

      const checkedServices = Array.from(
        surveyForm.querySelectorAll('input[name="services"]:checked')
      ).map((cb) => cb.value);

      if (!fullName || !phone || !address) return;

      const refId = 'RG-' + Math.floor(100000 + Math.random() * 900000);
      const servicesText = checkedServices.length ? checkedServices.join(', ') : 'General Technical Site Survey';

      const waMessage =
        `Hello RG SMART HUB (Rahul Sharma),%0A` +
        `Technical Site Survey Request (${refId}):%0A` +
        `• Name: ${encodeURIComponent(fullName)}%0A` +
        `• Phone: ${encodeURIComponent(phone)}%0A` +
        `• Property: ${encodeURIComponent(propertyType)}%0A` +
        `• Address: ${encodeURIComponent(address)}%0A` +
        `• Services: ${encodeURIComponent(servicesText)}%0A` +
        `• Preferred Slot: ${encodeURIComponent(slot || 'Flexible')}`;

      const waHref = `https://wa.me/919162970019?text=${waMessage}`;

      feedbackBox.innerHTML = `
        <div class="mono text-orange" style="font-size:0.74rem; letter-spacing:0.1em; margin-bottom:6px;">
          SURVEY REQUEST LOGGED • REF #${refId}
        </div>
        <h4 style="margin-bottom:8px;">Thank you, ${escapeHtml(fullName)}!</h4>
        <p style="font-size:0.9rem; color:var(--text-silver); margin-bottom:14px;">
          Your <strong>${escapeHtml(propertyType)}</strong> technical inspection request (${escapeHtml(servicesText)}) has been registered. Our engineering team will call you on <strong>${escapeHtml(phone)}</strong> within 24 hours to confirm your survey schedule.
        </p>
        <div class="flex-wrap-gap">
          <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-orange btn-sm">
            Confirm Instantly on WhatsApp &rarr;
          </a>
          <a href="tel:+919162970019" class="btn btn-outline btn-sm">
            Call +91 9162970019
          </a>
        </div>
      `;
      feedbackBox.classList.add('show');
      feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
});
