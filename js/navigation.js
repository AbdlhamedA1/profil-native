/**
 * ABDLHAMED ABDLRADY — NAVIGATION MODULE
 * 
 * Manages sticky navigation, scroll spy active states,
 * and accessible mobile drawer with keyboard focus management.
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('main-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu-drawer');
  const mobileMenuBackdrop = document.getElementById('mobile-menu-backdrop');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');

  // 1. Sticky Header Scroll Effect
  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('bg-[#0D1B2A]/90', 'backdrop-blur-md', 'border-b', 'border-[#1E3A5F]/80', 'py-3');
      header.classList.remove('py-5', 'border-transparent');
    } else {
      header.classList.remove('bg-[#0D1B2A]/90', 'backdrop-blur-md', 'border-b', 'border-[#1E3A5F]/80', 'py-3');
      header.classList.add('py-5', 'border-transparent');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile Menu Accessible Controls
  let previousActiveElement = null;

  const openMobileMenu = () => {
    previousActiveElement = document.activeElement;
    mobileMenu.classList.remove('translate-x-full');
    mobileMenuBackdrop.classList.remove('opacity-0', 'pointer-events-none');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Focus on close button or first link
    setTimeout(() => {
      if (closeMenuBtn) closeMenuBtn.focus();
    }, 100);
  };

  const closeMobileMenu = () => {
    mobileMenu.classList.add('translate-x-full');
    mobileMenuBackdrop.classList.add('opacity-0', 'pointer-events-none');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    if (previousActiveElement) {
      previousActiveElement.focus();
    }
  };

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', closeMobileMenu);
  }

  if (mobileMenuBackdrop) {
    mobileMenuBackdrop.addEventListener('click', closeMobileMenu);
  }

  // Keyboard navigation inside mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const isMenuOpen = menuBtn && menuBtn.getAttribute('aria-expanded') === 'true';
      if (isMenuOpen) {
        closeMobileMenu();
      }
    }
  });

  // Close mobile menu on clicking any navigation link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // 3. Scroll Spy Active Section Highlighting
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute('id');
        
        // Desktop nav links
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${currentId}`) {
            link.classList.add('text-[#8BC34A]', 'font-semibold');
            link.classList.remove('text-[#94A3B8]');
          } else {
            link.classList.remove('text-[#8BC34A]', 'font-semibold');
            link.classList.add('text-[#94A3B8]');
          }
        });

        // Mobile nav links
        mobileNavLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${currentId}`) {
            link.classList.add('text-[#8BC34A]', 'border-l-2', 'border-[#8BC34A]', 'pl-3');
            link.classList.remove('text-[#F5F7FA]', 'pl-0');
          } else {
            link.classList.remove('text-[#8BC34A]', 'border-l-2', 'border-[#8BC34A]', 'pl-3');
            link.classList.add('text-[#F5F7FA]', 'pl-0');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => activeObserver.observe(section));
});
