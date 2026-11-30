interface NavItem {
  label: string;
  href: string;
  isCta?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact', isCta: true },
];

function initScrollReveal(): void {
  const elements = document.querySelectorAll<HTMLElement>('.fade-in');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

function initFloatingNav(): void {
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero || document.querySelector('.floating-nav')) return;

  const nav = document.createElement('nav');
  nav.className = 'floating-nav';
  nav.setAttribute('aria-label', 'Section navigation');

  const brand = document.createElement('a');
  brand.className = 'nav-name';
  brand.href = '#top';
  brand.innerHTML = 'Josef <span>Razinger</span>';
  brand.style.textDecoration = 'none';

  const linksContainer = document.createElement('div');
  linksContainer.className = 'nav-links';

  NAV_ITEMS.forEach((item) => {
    const link = document.createElement('a');
    link.href = item.href;
    link.textContent = item.label;
    if (item.isCta) {
      link.className = 'btn-nav-gold';
    }
    linksContainer.appendChild(link);
  });

  nav.appendChild(brand);
  nav.appendChild(linksContainer);
  document.body.appendChild(nav);

  const onScroll = (): void => {
    const triggerPoint = hero.offsetHeight * 0.65;
    if (window.scrollY > triggerPoint) {
      nav.classList.add('visible');
    } else {
      nav.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initProjectFilters(): void {
  const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const cards = document.querySelectorAll<HTMLElement>('.project-card[data-category]');
  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter || 'all';

      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const matches = target === 'all' || categories.includes(target);
        card.style.display = matches ? 'flex' : 'none';
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initFloatingNav();
  initProjectFilters();
});
