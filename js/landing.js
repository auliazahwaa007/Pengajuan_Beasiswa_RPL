// Logika halaman Landing (index.html)

const navLinks = document.querySelectorAll('[data-nav-link]');

function updateActiveNav(targetHash) {
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === targetHash);
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      updateActiveNav(href);
    }
  });
});

// Perbarui indikator aktif saat menggulir ke bagian alur atau bantuan
const sectionIds = ['#beranda', '#alur-pengajuan', '#ketepatan'];
window.addEventListener(
  'scroll',
  () => {
    const scrollPos = window.scrollY + 140;
    let current = '#beranda';
    for (const id of sectionIds) {
      const el = document.querySelector(id);
      if (el && el.offsetTop <= scrollPos) {
        current = id;
      }
    }
    updateActiveNav(current);
  },
  { passive: true }
);
