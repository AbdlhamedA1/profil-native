/**
 * ABDLHAMED ABDLRADY — PROJECTS MODULE
 * 
 * Renders the editorial project archive and manages
 * the accessible rich project detail dialog modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  const projectsContainer = document.getElementById('projects-grid');
  const projectModal = document.getElementById('project-detail-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalContent = document.getElementById('modal-body');

  if (!projectsContainer || !window.PORTFOLIO_DATA) return;

  const currentLang = window.PORTFOLIO_DATA.currentLocale || 'en';
  const projects = window.PORTFOLIO_DATA.content[currentLang].projects;

  // Render Projects in an Editorial Layout (Asymmetric, varied compositions)
  const renderProjects = () => {
    projectsContainer.innerHTML = projects.map((project, index) => {
      const isEven = index % 2 === 1;
      const techList = project.technology.map(t => 
        `<span class="inline-flex items-center px-2.5 py-1 text-xs font-mono bg-[#112236] border border-[#1E3A5F] text-[#8BC34A] rounded-sm">${t}</span>`
      ).join('');

      const focusList = project.focus.map(f =>
        `<span class="text-xs font-mono text-[#94A3B8]">• ${f}</span>`
      ).join(' ');

      return `
        <article class="project-card-editorial workshop-cadre rounded-md p-6 lg:p-8 mb-12 last:mb-0 transition-all duration-300" data-project-id="${project.id}">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${isEven ? 'lg:flex-row-reverse' : ''}">
            
            <!-- Project Meta & Story (Cols 1-5 or 8-12) -->
            <div class="lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'} flex flex-col justify-between h-full">
              <div>
                <!-- Editorial Index Header -->
                <div class="flex items-center justify-between pb-4 mb-4 border-b border-[#1E3A5F]">
                  <span class="font-mono text-xl lg:text-2xl font-bold text-[#8BC34A] tracking-wider">${project.num} //</span>
                  <span class="text-xs font-mono text-[#94A3B8] tracking-widest uppercase bg-[#0D1B2A] px-2.5 py-1 border border-[#1E3A5F] rounded-sm">${project.category}</span>
                </div>

                <h3 class="font-editorial text-2xl lg:text-3xl font-bold text-white mb-3 hover:text-[#8BC34A] transition-colors">
                  <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="hover:underline">
                    ${project.title}
                  </a>
                </h3>

                <p class="text-[#F5F7FA] text-sm lg:text-base leading-relaxed mb-5 font-normal">
                  ${project.shortDesc}
                </p>

                <!-- Focus Areas -->
                <div class="mb-5 flex flex-wrap gap-x-3 gap-y-1">
                  ${focusList}
                </div>

                <!-- Technologies -->
                <div class="flex flex-wrap gap-2 mb-6">
                  ${techList}
                </div>
              </div>

              <!-- Action Triggers -->
              <div class="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1E3A5F]/60">
                <a href="${project.liveUrl}" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   class="inline-flex items-center gap-2 px-4 py-2.5 bg-[#2E7D32] hover:bg-[#256629] text-white text-xs font-mono font-semibold tracking-wider rounded-sm transition-all focus-visible:outline-2 focus-visible:outline-[#8BC34A]">
                  <span>VIEW LIVE PROJECT</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                </a>

                <button type="button" 
                        class="open-modal-btn inline-flex items-center gap-2 px-4 py-2.5 bg-[#162B44] hover:bg-[#1D3554] text-[#F5F7FA] hover:text-[#8BC34A] border border-[#1E3A5F] text-xs font-mono font-medium tracking-wider rounded-sm transition-all"
                        data-project-id="${project.id}">
                  <span>SPECS & DETAILS</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </button>

                <a href="${project.githubUrl}" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   class="inline-flex items-center gap-1.5 px-3 py-2.5 text-[#94A3B8] hover:text-white text-xs font-mono transition-colors"
                   aria-label="View source code on GitHub">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                  <span>GITHUB</span>
                </a>
              </div>
            </div>

            <!-- Project Visual Showcase (Cols 6-12 or 1-7) -->
            <div class="lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}">
              <div class="relative group cursor-pointer overflow-hidden rounded-md border border-[#1E3A5F] bg-[#0A1624] shadow-xl"
                   onclick="openProjectModal('${project.id}')">
                
                <!-- Browser Bar Mockup -->
                <div class="flex items-center justify-between px-3 py-2 bg-[#0E1A29] border-b border-[#1E3A5F]">
                  <div class="flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-full bg-[#334155]"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-[#334155]"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-[#334155]"></span>
                  </div>
                  <div class="text-[11px] font-mono text-[#64748B] truncate max-w-[200px] sm:max-w-xs">
                    ${project.liveUrl.replace('https://', '')}
                  </div>
                  <span class="text-[10px] font-mono text-[#8BC34A] flex items-center gap-1">
                    <span class="w-1.5 h-1.5 rounded-full bg-[#8BC34A]"></span> LIVE
                  </span>
                </div>

                <!-- Screenshot with subtle scale on hover -->
                <div class="relative overflow-hidden aspect-[16/10] bg-[#0A1624]">
                  <img src="${project.image}" 
                       alt="Screenshot of ${project.title} - ${project.category}" 
                       loading="lazy" 
                       class="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                  
                  <!-- Overlay trigger badge -->
                  <div class="absolute inset-0 bg-[#0D1B2A]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                    <span class="px-4 py-2 bg-[#0D1B2A]/90 border border-[#8BC34A] text-[#8BC34A] font-mono text-xs font-semibold tracking-wider rounded-sm shadow-lg backdrop-blur-sm">
                      CLICK TO INSPECT SPECS
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </article>
      `;
    }).join('');

    // Attach click listeners for open modal buttons
    document.querySelectorAll('.open-modal-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const projectId = btn.getAttribute('data-project-id');
        openProjectModal(projectId);
      });
    });
  };

  // 2. Open Project Detail Modal
  let lastActiveFocus = null;

  window.openProjectModal = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    if (!project || !projectModal || !modalContent) return;

    lastActiveFocus = document.activeElement;

    const techChips = project.technology.map(t => 
      `<span class="px-3 py-1 text-xs font-mono bg-[#112236] border border-[#1E3A5F] text-[#8BC34A] rounded-sm">${t}</span>`
    ).join('');

    const highlightsList = project.highlights ? project.highlights.map(h => 
      `<li class="flex items-start gap-2 text-sm text-[#F5F7FA]">
        <span class="text-[#8BC34A] font-mono mt-0.5 font-bold">›</span>
        <span>${h}</span>
      </li>`
    ).join('') : '';

    const galleryThumbs = project.gallery && project.gallery.length > 1 ? `
      <div class="mt-4 pt-4 border-t border-[#1E3A5F]">
        <h5 class="text-xs font-mono text-[#94A3B8] uppercase tracking-wider mb-2">INTERFACE SNAPSHOTS</h5>
        <div class="grid grid-cols-3 gap-3">
          ${project.gallery.map((imgUrl, i) => `
            <button type="button" 
                    class="gallery-thumb-btn border-2 border-[#1E3A5F] hover:border-[#8BC34A] rounded overflow-hidden aspect-video transition-all ${i === 0 ? 'border-[#8BC34A]' : ''}"
                    onclick="switchModalImage('${imgUrl}', this)">
              <img src="${imgUrl}" alt="Snapshot ${i + 1}" class="w-full h-full object-cover">
            </button>
          `).join('')}
        </div>
      </div>
    ` : '';

    modalContent.innerHTML = `
      <div class="space-y-6">
        <!-- Header -->
        <div class="flex items-start justify-between border-b border-[#1E3A5F] pb-4">
          <div>
            <div class="flex items-center gap-3 mb-1">
              <span class="font-mono text-sm font-bold text-[#8BC34A]">${project.num} // ARCHIVE</span>
              <span class="text-xs font-mono text-[#94A3B8] uppercase tracking-wider bg-[#112236] px-2 py-0.5 border border-[#1E3A5F] rounded-sm">${project.category}</span>
            </div>
            <h2 class="font-editorial text-2xl lg:text-3xl font-bold text-white">${project.title}</h2>
          </div>
        </div>

        <!-- Featured Image -->
        <div class="border border-[#1E3A5F] rounded-md overflow-hidden bg-[#0A1624]">
          <div class="px-3 py-2 bg-[#0E1A29] border-b border-[#1E3A5F] flex items-center justify-between">
            <span class="font-mono text-xs text-[#94A3B8]">PREVIEW // ${project.title}</span>
            <span class="font-mono text-xs text-[#8BC34A]">ROLE: ${project.role}</span>
          </div>
          <div class="aspect-[16/10] overflow-hidden bg-[#0D1B2A]">
            <img id="modal-active-img" src="${project.image}" alt="${project.title}" class="w-full h-full object-contain bg-[#08111A]">
          </div>
        </div>

        ${galleryThumbs}

        <!-- Description -->
        <div>
          <h4 class="font-editorial text-lg font-bold text-white mb-2">PROJECT OVERVIEW</h4>
          <p class="text-[#F5F7FA] text-sm lg:text-base leading-relaxed">
            ${project.fullDesc}
          </p>
          ${project.isDemo && project.note ? `
            <div class="mt-3 p-3 bg-[#112236] border-l-2 border-[#FFC107] text-xs font-mono text-[#F5F7FA]">
              <span class="text-[#FFC107] font-bold">NOTE:</span> ${project.note}
            </div>
          ` : ''}
        </div>

        <!-- Key Engineering Highlights -->
        ${highlightsList ? `
          <div>
            <h4 class="font-editorial text-lg font-bold text-white mb-2">KEY IMPLEMENTATION HIGHLIGHTS</h4>
            <ul class="space-y-2">
              ${highlightsList}
            </ul>
          </div>
        ` : ''}

        <!-- Technologies Used -->
        <div>
          <h4 class="font-editorial text-sm font-bold text-[#94A3B8] font-mono uppercase tracking-wider mb-2">TECHNOLOGY STACK</h4>
          <div class="flex flex-wrap gap-2">
            ${techChips}
          </div>
        </div>

        <!-- Action Links -->
        <div class="pt-6 border-t border-[#1E3A5F] flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-3">
            <a href="${project.liveUrl}" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2E7D32] hover:bg-[#256629] text-white text-xs font-mono font-semibold tracking-wider rounded-sm transition-all focus-visible:outline-2 focus-visible:outline-[#8BC34A]">
              <span>LAUNCH LIVE DEMO</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </a>

            <a href="${project.githubUrl}" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="inline-flex items-center gap-2 px-4 py-2.5 bg-[#112236] hover:bg-[#162B44] text-[#F5F7FA] border border-[#1E3A5F] text-xs font-mono font-medium tracking-wider rounded-sm transition-all">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              <span>GITHUB</span>
            </a>
          </div>

          <a href="https://wa.me/qr/DW2VJG5JJRINO1" 
             target="_blank" 
             rel="noopener noreferrer" 
             class="inline-flex items-center gap-1.5 text-xs font-mono text-[#8BC34A] hover:underline">
            <span>DISCUSS SIMILAR PROJECT</span>
            <span>→</span>
          </a>
        </div>
      </div>
    `;

    if (typeof projectModal.showModal === 'function') {
      projectModal.showModal();
    } else {
      projectModal.setAttribute('open', '');
    }
    document.body.style.overflow = 'hidden';

    // Focus close button inside dialog
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  window.switchModalImage = (imgSrc, btn) => {
    const activeImg = document.getElementById('modal-active-img');
    if (activeImg) activeImg.src = imgSrc;

    document.querySelectorAll('.gallery-thumb-btn').forEach(b => {
      b.classList.remove('border-[#8BC34A]');
      b.classList.add('border-[#1E3A5F]');
    });
    if (btn) {
      btn.classList.add('border-[#8BC34A]');
      btn.classList.remove('border-[#1E3A5F]');
    }
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    if (typeof projectModal.close === 'function') {
      projectModal.close();
    } else {
      projectModal.removeAttribute('open');
    }
    document.body.style.overflow = '';

    if (lastActiveFocus) {
      lastActiveFocus.focus();
    }
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (projectModal) {
    // Backdrop click
    projectModal.addEventListener('click', (e) => {
      const rect = projectModal.getBoundingClientRect();
      const isInDialog = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
      if (!isInDialog) {
        closeProjectModal();
      }
    });

    // Escape key
    projectModal.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeProjectModal();
    });
  }

  // Initial render
  renderProjects();
});
