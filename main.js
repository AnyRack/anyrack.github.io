(() => {
  /* ------------------------------------------------------------------------
     Mobile navigation drawer
     ------------------------------------------------------------------------ */
  const toggleBtn = document.querySelector('[data-nav-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');

  if (toggleBtn && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    };

    toggleBtn.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Warehouse Bay Schematic (Home Hero)
     ------------------------------------------------------------------------ */
  const schematic = document.querySelector('[data-schematic]');

  if (schematic) {
    const zoneCopy = {
      storage: {
        title: 'Storage — Rack-free totes, anchorless ASRS & rack retrofits',
        desc: 'Dense goods-to-person storage without bolting steel into a leased slab—or robots that run directly inside the racking you already own.'
      },
      sortation: {
        title: 'Sortation — Modular robotic sortation',
        desc: 'Order and parcel sorting that installs in weeks and scales by adding robots as volume grows—no fixed conveyor spiderwebs.'
      },
      dock: {
        title: 'Dock — Trailer unload/load & mixed-case palletizing',
        desc: 'Automates the hardest manual work on the dock and builds store-ready pallets without upstream sequencing.'
      },
      inventory: {
        title: 'Inventory — Autonomous inventory drones',
        desc: 'Automated cycle counts and location audits across full aisles—without putting operators up on lifts.'
      }
    };

    const zones = schematic.querySelectorAll('[data-zone]');
    const tabs = schematic.querySelectorAll('[data-zone-tab]');
    const titleEl = schematic.querySelector('[data-readout-title]');
    const descEl = schematic.querySelector('[data-readout-desc]');

    const activateZone = (key) => {
      const data = zoneCopy[key];
      if (!data) return;

      zones.forEach((z) => {
        z.classList.toggle('is-active', z.getAttribute('data-zone') === key);
      });
      tabs.forEach((t) => {
        const active = t.getAttribute('data-zone-tab') === key;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activateZone(tab.getAttribute('data-zone-tab'));
      });
    });

    zones.forEach((zone) => {
      zone.addEventListener('click', () => {
        activateZone(zone.getAttribute('data-zone'));
      });
      zone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateZone(zone.getAttribute('data-zone'));
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form (GitHub Pages compatible)
     To connect a live form service (Formspree, Web3Forms, Basin, etc.),
     paste your endpoint URL below. Until then, submissions open a pre-filled
     email draft and show a clean on-page confirmation.
     ------------------------------------------------------------------------ */
  const FORM_ENDPOINT = 'https://api.web3forms.com/submit';
  const WEB3FORMS_KEY = '08d2ba5f-6aee-4029-8338-5131bbc7be6f';
  const CONTACT_EMAIL = 'hello@anyrack.net';

  const form = document.querySelector('[data-contact-form]');
  const statusEl = document.querySelector('[data-form-status]');

  if (form && statusEl) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const company = String(data.get('company') || '').trim();
      const buildingSize = String(data.get('building_size') || '').trim();
      const problem = String(data.get('problem') || '').trim();

      if (!name || !email || !company || !problem) {
        statusEl.className = 'form-status form-status--err is-visible';
        statusEl.textContent = 'Please fill in your name, email, company, and what you are trying to fix.';
        return;
      }

      if (FORM_ENDPOINT) {
        data.append('access_key', WEB3FORMS_KEY);
        data.append('subject', `Engineering study inquiry — ${company}`);
        data.append('from_name', 'AnyRack website');
        try {
          const res = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: data
          });

          if (res.ok) {
            form.reset();
            statusEl.className = 'form-status form-status--ok is-visible';
            statusEl.textContent = 'Received. AJ and Dan will review your note and get back to you within one business day.';
          } else {
            throw new Error('Submission error');
          }
        } catch {
          statusEl.className = 'form-status form-status--err is-visible';
          statusEl.textContent = `Could not send automatically. Email us directly at ${CONTACT_EMAIL}.`;
        }
        return;
      }

      const subject = encodeURIComponent(`Engineering study inquiry — ${company}`);
      const body = encodeURIComponent(
        [
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company}`,
          `Building size: ${buildingSize || 'Not specified'}`,
          '',
          'What we are trying to fix:',
          problem
        ].join('\n')
      );

      statusEl.className = 'form-status form-status--ok is-visible';
      statusEl.innerHTML =
        `Your inquiry is ready to send. Opening your email client addressed to <strong>${CONTACT_EMAIL}</strong>—or copy and email us directly if your browser doesn't open mail links.`;

      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    });
  }
})();
