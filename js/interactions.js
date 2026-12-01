/**
 * ABDLHAMED ABDLRADY — INTERACTIONS & MICRO-EXPERIENCES
 * 
 * Handles certificate dialog viewer, clipboard copy utilities,
 * toast notifications, smooth scroll offsets, and contact helpers.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Toast Notification Utility
  const toast = document.getElementById('copy-toast');
  const toastMessage = document.getElementById('toast-message');

  const showToast = (message) => {
    if (!toast) return;
    if (toastMessage) toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  };

  // 2. Copy Email to Clipboard
  const copyEmailBtns = document.querySelectorAll('.copy-email-btn');
  copyEmailBtns.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = 'abdalhamedabass@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('✓ Email copied: abdalhamedabass@gmail.com');
      } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('✓ Email copied: abdalhamedabass@gmail.com');
      }
    });
  });

  // 3. Certificate Modal Viewer
  const certModal = document.getElementById('certificate-modal');
  const openCertBtns = document.querySelectorAll('.view-certificate-btn');
  const closeCertBtn = document.getElementById('close-cert-btn');
  let certLastFocus = null;

  const openCertificate = (btn) => {
    if (!certModal) return;
    if (btn && btn.dataset.certImage) {
      const img = document.getElementById('cert-modal-img');
      const title = document.getElementById('cert-modal-title');
      const program = document.getElementById('cert-modal-program');
      const details = document.getElementById('cert-modal-details');
      if (img) { img.src = btn.dataset.certImage; img.alt = btn.dataset.certAlt || ''; }
      if (title) title.textContent = btn.dataset.certTitle || ('CERTIFICATE // ' + (btn.dataset.certSource || ''));
      if (program) program.textContent = 'PROGRAM: ' + (btn.dataset.certProgram || '');
      if (details) details.textContent = btn.dataset.certDetails || '';
    }
    certLastFocus = document.activeElement;
    if (typeof certModal.showModal === 'function') {
      certModal.showModal();
    } else {
      certModal.setAttribute('open', '');
    }
    document.body.style.overflow = 'hidden';
    if (closeCertBtn) closeCertBtn.focus();
  };

  const closeCertificate = () => {
    if (!certModal) return;
    if (typeof certModal.close === 'function') {
      certModal.close();
    } else {
      certModal.removeAttribute('open');
    }
    document.body.style.overflow = '';
    if (certLastFocus) certLastFocus.focus();
  };

  openCertBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCertificate(btn);
    });
  });

  if (closeCertBtn) {
    closeCertBtn.addEventListener('click', closeCertificate);
  }

  if (certModal) {
    certModal.addEventListener('click', (e) => {
      const rect = certModal.getBoundingClientRect();
      const inside = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
      if (!inside) closeCertificate();
    });

    certModal.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeCertificate();
    });
  }

  // 4. Quick Message Composer (WhatsApp & Email Launcher)
  const contactForm = document.getElementById('quick-inquiry-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inquiry-name')?.value.trim() || 'Client';
      const projectType = document.getElementById('inquiry-type')?.value || 'Website Development';
      const message = document.getElementById('inquiry-message')?.value.trim() || 'Hello Abdlhamed, I would like to discuss a project.';

      const encodedText = encodeURIComponent(`Hi Abdlhamed, my name is ${name}. I am inquiring about: ${projectType}.\n\nDetails: ${message}`);
      
      // WhatsApp Direct
      const whatsappUrl = `https://wa.me/qr/DW2VJG5JJRINO1`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp to send your message...');
    });
  }

  // 5. Scroll Reveals (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (revealElements.length > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-4');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => {
      el.classList.add('transition-all', 'duration-500', 'ease-out', 'opacity-0', 'translate-y-4');
      revealObserver.observe(el);
    });
  }
});
