/* ========================================================= */
/* Lógica e Interatividade - Carne de Sol de Carlos Chagas    */
/* Arquivo: js/script.js                                     */
/* ========================================================= */

let currentPage = 'inicio';

const svgIcons = {
  'edit-3': '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-15.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-15.66 6.36 1.41-1.41M17.66 6.34l1.41-1.41"/>',
  'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'store': '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/>',
  'landmark': '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  'package': '<path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/>',
  'flame': '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  'utensils': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  'soup': '<path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/><path d="M19.5 12 22 6"/><path d="M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/><path d="M11.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/><path d="M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/>',
  'sparkles': '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
  'chef-hat': '<path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/><line x1="6" x2="18" y1="17" y2="17"/>',
  'scissors': '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" x2="8.12" y1="4" y2="15.88"/><line x1="14.47" x2="20" y1="14.48" y2="20"/><line x1="8.12" x2="12" y1="8.12" y2="12"/>',
  'scale': '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  'wind': '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
  'edit-2': '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  'mic': '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
  'navigation': '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  'compass': '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  'newspaper': '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
  'instagram': '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
  'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'check-circle-2': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'
};

function renderLucideIcons() {
  try {
    document.querySelectorAll('[data-lucide]').forEach((el) => {
      const name = el.getAttribute('data-lucide');
      if (name && svgIcons[name]) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const className = el.getAttribute('class') || 'w-4 h-4';
        svg.setAttribute('class', className);
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '2');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        svg.setAttribute('aria-hidden', 'true');
        svg.innerHTML = svgIcons[name];
        if (el.parentNode) {
          el.parentNode.replaceChild(svg, el);
        }
      }
    });
  } catch (err) {
    console.error('Erro ao renderizar ícones:', err);
  }
}

function switchPage(pageId) {
  try {
    currentPage = pageId;

    document.querySelectorAll('.page-section').forEach((section) => {
      section.classList.add('hidden');
    });

    const targetSection = document.getElementById('page-' + pageId);
    if (targetSection) {
      targetSection.classList.remove('hidden');
    }

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.remove('bg-terracotta', 'text-white', 'shadow-sm');
      btn.classList.add('text-charcoal', 'hover:bg-parchmentDark');
    });

    const activeBtn = document.getElementById('nav-' + pageId);
    if (activeBtn) {
      activeBtn.classList.remove('text-charcoal', 'hover:bg-parchmentDark');
      activeBtn.classList.add('bg-terracotta', 'text-white', 'shadow-sm');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    console.error('Erro ao alternar página:', err);
  }
}

function toggleStudentModal() {
  try {
    const modal = document.getElementById('student-modal');
    if (modal) {
      modal.classList.toggle('hidden');
    }
  } catch (err) {
    console.error('Erro ao abrir/fechar modal:', err);
  }
}

function setTextSafe(id, value) {
  const el = document.getElementById(id);
  if (el && value) {
    el.textContent = value;
  }
}

function getInputValueSafe(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function saveInterviewData() {
  try {
    const devName = getInputValueSafe('input-dev-name');
    const devIgHandle = getInputValueSafe('input-dev-ig-handle');
    const devIgUrl = getInputValueSafe('input-dev-ig-url');

    const name = getInputValueSafe('input-interview-name');
    const role = getInputValueSafe('input-interview-role');
    const date = getInputValueSafe('input-interview-date');
    const quote = getInputValueSafe('input-interview-quote');

    const cap1 = getInputValueSafe('input-caption-1');
    const cap2 = getInputValueSafe('input-caption-2');
    const cap3 = getInputValueSafe('input-caption-3');

    if (devName) {
      setTextSafe('footer-dev-name', devName);
    }

    const igLink = document.getElementById('footer-dev-instagram-link');
    if (devIgHandle) {
      const cleanHandle = devIgHandle.startsWith('@') ? devIgHandle : '@' + devIgHandle;
      setTextSafe('footer-dev-instagram-label', cleanHandle);
      if (!devIgUrl && igLink) {
        igLink.href = 'https://www.instagram.com/' + cleanHandle.slice(1) + '/';
      }
    }

    if (devIgUrl && igLink) {
      const safeUrl = devIgUrl.startsWith('http://') || devIgUrl.startsWith('https://')
        ? devIgUrl
        : 'https://' + devIgUrl;
      igLink.href = safeUrl;
      if (!devIgHandle) {
        setTextSafe('footer-dev-instagram-label', 'Instagram');
      }
    }

    if (name) {
      setTextSafe('display-interview-name', name);
      setTextSafe('fontes-interview-name', name);
      setTextSafe('home-interview-name', name);
    }

    if (role || date) {
      const formattedRole = `${role || 'Produtor local'} · Carlos Chagas, MG (Autorizado em ${date || '09/12/2026'})`;
      setTextSafe('display-interview-role', formattedRole);
      setTextSafe('fontes-interview-role', formattedRole);
      setTextSafe('home-interview-role', `${role || 'Açougueiro local'} · Carlos Chagas, MG`);
    }

    if (quote) {
      const cleanQuote = `“${quote.replace(/^[“"]|[”"]$/g, '')}”`;
      setTextSafe('display-interview-quote', cleanQuote);
      setTextSafe('home-interview-quote', cleanQuote);
    }

    if (cap1) setTextSafe('caption-photo-1', cap1);
    if (cap2) setTextSafe('caption-photo-2', cap2);
    if (cap3) setTextSafe('caption-photo-3', cap3);

    toggleStudentModal();
    showToast('Dados do rodapé, entrevista e legendas atualizados!');
  } catch (err) {
    console.error('Erro ao salvar dados:', err);
    showToast('Não foi possível salvar os dados. Verifique os campos.');
  }
}

function copyCurrentPageText() {
  try {
    const section = document.getElementById('page-' + currentPage);
    if (!section) return;

    const textToCopy = section.innerText
      .replace(/Editar Nome e Fala do Entrevistado/g, '')
      .trim();

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(textToCopy)
        .then(() => showToast('Texto da página copiado!'))
        .catch(() => fallbackCopyText(textToCopy));
    } else {
      fallbackCopyText(textToCopy);
    }
  } catch (err) {
    console.error('Erro ao copiar texto:', err);
    showToast('Não foi possível copiar automaticamente.');
  }
}

function fallbackCopyText(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand('copy');
    showToast('Texto da página copiado!');
  } catch (err) {
    showToast('Não foi possível copiar automaticamente. Selecione o texto na tela.');
  }

  document.body.removeChild(textarea);
}

function showToast(message) {
  try {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (toast && toastMsg) {
      toastMsg.textContent = message;
      toast.classList.remove('translate-y-20', 'opacity-0');
      setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
      }, 3500);
    }
  } catch (err) {
    console.error('Erro no toast:', err);
  }
}

// Garante acesso global explícito para atributos onclick do HTML
window.switchPage = switchPage;
window.toggleStudentModal = toggleStudentModal;
window.saveInterviewData = saveInterviewData;
window.copyCurrentPageText = copyCurrentPageText;
window.showToast = showToast;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderLucideIcons);
} else {
  renderLucideIcons();
}
