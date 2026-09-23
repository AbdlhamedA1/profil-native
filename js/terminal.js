/**
 * ABDLHAMED ABDLRADY — DEVELOPER TERMINAL COMPONENT
 * 
 * Minimalist, editorial interactive terminal element.
 * Simulates developer workshop session with real commands and subtle interactivity.
 */

document.addEventListener('DOMContentLoaded', () => {
  const terminalBody = document.getElementById('terminal-content');
  if (!terminalBody) return;

  const lines = [
    { type: 'command', text: 'whoami' },
    { type: 'output', text: 'abdlhamed' },
    { type: 'command', text: 'cat role.txt' },
    { type: 'output', text: 'front-end developer • building modern web experiences' },
    { type: 'command', text: 'status --verbose' },
    { type: 'output-multiline', lines: [
      '⚡ status: available for freelance & projects',
      '📦 stack:  HTML5 • CSS3 • Tailwind • Vanilla JS • React.js',
      '🎯 focus:  clean code • responsive UI • web accessibility'
    ]},
    { type: 'command', text: 'cat philosophy.sh' },
    { type: 'output-highlight', text: 'BUILD  →  TEST  →  BREAK  →  FIX  →  SHIP' }
  ];

  let currentLineIndex = 0;
  let charIndex = 0;

  // Render initial static structure or typewrite smoothly
  const renderLine = () => {
    if (currentLineIndex >= lines.length) {
      // Done typing - append ready prompt with blinking cursor
      const promptLine = document.createElement('div');
      promptLine.className = 'flex items-center text-xs lg:text-sm text-[#94A3B8] mt-2';
      promptLine.innerHTML = `
        <span class="text-[#8BC34A] font-bold mr-2">abdlhamed@workshop:~$</span>
        <span class="text-[#F5F7FA]">echo "ready to ship."</span>
        <span class="terminal-cursor"></span>
      `;
      terminalBody.appendChild(promptLine);
      return;
    }

    const item = lines[currentLineIndex];

    if (item.type === 'command') {
      const cmdRow = document.createElement('div');
      cmdRow.className = 'flex items-center text-xs lg:text-sm font-mono text-[#94A3B8]';
      cmdRow.innerHTML = `<span class="text-[#8BC34A] font-bold mr-2">$</span><span class="text-white font-medium typing-text"></span>`;
      terminalBody.appendChild(cmdRow);

      const typingSpan = cmdRow.querySelector('.typing-text');
      const text = item.text;
      let i = 0;

      const typeChar = () => {
        if (i < text.length) {
          typingSpan.textContent += text.charAt(i);
          i++;
          setTimeout(typeChar, 25);
        } else {
          currentLineIndex++;
          setTimeout(renderLine, 150);
        }
      };

      typeChar();

    } else if (item.type === 'output') {
      const outRow = document.createElement('div');
      outRow.className = 'text-xs lg:text-sm font-mono text-[#F5F7FA] pl-4 mb-2';
      outRow.textContent = item.text;
      terminalBody.appendChild(outRow);
      currentLineIndex++;
      setTimeout(renderLine, 100);

    } else if (item.type === 'output-multiline') {
      const container = document.createElement('div');
      container.className = 'text-xs lg:text-sm font-mono text-[#F5F7FA] pl-4 mb-2 space-y-0.5';
      item.lines.forEach(l => {
        const row = document.createElement('div');
        row.textContent = l;
        container.appendChild(row);
      });
      terminalBody.appendChild(container);
      currentLineIndex++;
      setTimeout(renderLine, 120);

    } else if (item.type === 'output-highlight') {
      const hlRow = document.createElement('div');
      hlRow.className = 'text-xs lg:text-sm font-mono pl-4 mb-2 font-bold text-[#8BC34A] flex items-center gap-1.5 flex-wrap';
      hlRow.innerHTML = `
        <span>BUILD</span>
        <span class="text-[#FFC107]">●</span>
        <span>TEST</span>
        <span class="text-[#FFC107]">●</span>
        <span>BREAK</span>
        <span class="text-[#FFC107]">●</span>
        <span>FIX</span>
        <span class="text-[#FFC107]">●</span>
        <span>SHIP</span>
      `;
      terminalBody.appendChild(hlRow);
      currentLineIndex++;
      setTimeout(renderLine, 150);
    }
  };

  // Check prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    // Instant render without typing delay
    terminalBody.innerHTML = `
      <div class="space-y-1.5 font-mono text-xs lg:text-sm">
        <div><span class="text-[#8BC34A] font-bold mr-2">$</span><span class="text-white">whoami</span></div>
        <div class="text-[#F5F7FA] pl-4">abdlhamed</div>
        <div><span class="text-[#8BC34A] font-bold mr-2">$</span><span class="text-white">cat role.txt</span></div>
        <div class="text-[#F5F7FA] pl-4">front-end developer • building modern web experiences</div>
        <div><span class="text-[#8BC34A] font-bold mr-2">$</span><span class="text-white">status --verbose</span></div>
        <div class="text-[#F5F7FA] pl-4 space-y-0.5">
          <div>⚡ status: available for freelance & projects</div>
          <div>📦 stack:  HTML5 • CSS3 • Tailwind • Vanilla JS • React.js</div>
          <div>🎯 focus:  clean code • responsive UI • web accessibility</div>
        </div>
        <div><span class="text-[#8BC34A] font-bold mr-2">$</span><span class="text-white">cat philosophy.sh</span></div>
        <div class="pl-4 font-bold text-[#8BC34A] flex items-center gap-1.5 flex-wrap">
          <span>BUILD</span> <span class="text-[#FFC107]">●</span>
          <span>TEST</span> <span class="text-[#FFC107]">●</span>
          <span>BREAK</span> <span class="text-[#FFC107]">●</span>
          <span>FIX</span> <span class="text-[#FFC107]">●</span>
          <span>SHIP</span>
        </div>
        <div class="flex items-center text-[#94A3B8] mt-2">
          <span class="text-[#8BC34A] font-bold mr-2">abdlhamed@workshop:~$</span>
          <span class="text-[#F5F7FA]">echo "ready to ship."</span>
          <span class="terminal-cursor"></span>
        </div>
      </div>
    `;
  } else {
    // Start smooth typing with brief initial pause
    setTimeout(renderLine, 300);
  }
});
