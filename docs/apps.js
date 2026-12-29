/* The details page of an app, opened by its card or by a link such as #app-live-cockpit; the AWD ON/OFF section and its popup. */
(function () {
  const open = () => {
    const id = window.location.hash.slice(1);
    const page = id.startsWith('app-') ? document.getElementById(id) : null;
    document.querySelectorAll('dialog.app-dialog[open]').forEach((d) => d !== page && d.close());
    if (page && !page.open && !document.getElementById('viewLanding').classList.contains('hidden')) {
      page.showModal();
      page.querySelector('.app-dialog-body').scrollTop = 0;
    }
  };

  document.querySelectorAll('dialog').forEach((d) => {
    d.addEventListener('click', (e) => {
      if (e.target === d || e.target.closest('[data-close]')) d.close();
    });
    d.addEventListener('close', () => {
      /* Off the address, without a jump to the top */
      if (window.location.hash === `#${d.id}`) window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
    });
    const big = d.querySelector('.app-gallery img');
    const buttons = d.querySelectorAll('.app-thumbs button');
    buttons.forEach((b) =>
      b.addEventListener('click', () => {
        big.src = b.querySelector('img').src;
        big.alt = b.getAttribute('aria-label');
        d.querySelector('.app-gallery figcaption').textContent = big.alt;
        buttons.forEach((x) => x.classList.toggle('active', x === b));
      })
    );
  });

  /* The first screen: a list, and the app that has the frame is on the car screen */
  const hero = document.getElementById('heroScreen');
  const heroButtons = [...hero.querySelectorAll('.hero-menu button')];
  const heroImg = hero.querySelector('img');
  const heroText = hero.querySelector('figcaption span');
  const heroLink = hero.querySelector('figcaption a');
  heroButtons.forEach((b) =>
    b.addEventListener('click', () => {
      const name = b.firstChild.textContent.trim(); // without the word Soon
      heroImg.src = b.dataset.screen;
      heroImg.alt = `${name} on the CIC screen`;
      heroText.textContent = b.dataset.text;
      heroLink.textContent = `See ${name}`;
      heroLink.href = b.dataset.app;
      heroButtons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    })
  );
  /* The other pictures come after the page, so a click shows them at once */
  window.addEventListener('load', () => heroButtons.forEach((b) => (new Image().src = b.dataset.screen)));

  /* The menu of a small window closes after a choice and on a click beside it */
  const menu = document.getElementById('navMenu');
  document.addEventListener('click', (e) => {
    if (menu.open && !(menu.contains(e.target) && !e.target.closest('nav a'))) menu.open = false;
  });

  const awd = document.getElementById('awd');
  awd.querySelectorAll('[data-set]').forEach((b) =>
    b.addEventListener('click', () => {
      awd.dataset.awd = b.dataset.set;
      awd.querySelectorAll('[data-set]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    })
  );

  const warnBtn = document.getElementById('btnAwdWarning');
  const warnDialog = document.getElementById('xdriveWarningDialog');
  if (warnBtn && warnDialog) {
    warnBtn.addEventListener('click', () => {
      if (!warnDialog.open) warnDialog.showModal();
    });
  }

  window.addEventListener('hashchange', open);
  open();

  /* Once per visitor, and only on a plain visit: not over a payment or password page, nor over a link to a part of the page */
  const SEEN = 'cic-awd-popup-seen';
  const popup = document.getElementById('awdPopup');
  const store = (f) => {
    try {
      return f(window.localStorage);
    } catch {
      return null;
    }
  };
  if (popup && !window.location.hash && !document.getElementById('viewLanding').classList.contains('hidden') && !store((l) => l.getItem(SEEN))) {
    setTimeout(() => {
      if (document.querySelector('dialog[open]') || window.location.hash) return;
      popup.querySelector('.awd-popup-car').prepend(awd.querySelector('.awd-car').cloneNode(true));
      popup.showModal();
      const turn = setInterval(() => (popup.dataset.awd = popup.dataset.awd === 'on' ? 'off' : 'on'), 2600);
      popup.addEventListener('close', () => clearInterval(turn));
      store((l) => l.setItem(SEEN, '1'));
    }, 1200);
  }
})();
