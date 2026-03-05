import './style.css';
import QRCode from 'qrcode';

// DOM Elements
const qrInput = document.getElementById('qr-input') as HTMLTextAreaElement;
const charCount = document.getElementById('char-count') as HTMLSpanElement;
const charCountWrap = document.querySelector('.char-count') as HTMLDivElement;
const qrPlaceholder = document.getElementById('qr-placeholder') as HTMLDivElement;
const qrDisplay = document.getElementById('qr-display') as HTMLDivElement;
const qrCanvas = document.getElementById('qr-canvas') as HTMLCanvasElement;
const btnDownload = document.getElementById('btn-download') as HTMLButtonElement;
const btnCopy = document.getElementById('btn-copy') as HTMLButtonElement;
const fgColor = document.getElementById('fg-color') as HTMLInputElement;
const bgColor = document.getElementById('bg-color') as HTMLInputElement;
const fgColorValue = document.getElementById('fg-color-value') as HTMLSpanElement;
const bgColorValue = document.getElementById('bg-color-value') as HTMLSpanElement;
const sizeBtns = document.querySelectorAll('.size-btn') as NodeListOf<HTMLButtonElement>;

// State
let currentSize = 300;
let debounceTimer: ReturnType<typeof setTimeout>;
let currentDataUrl = '';

// ============================
// QR Code Generation
// ============================
async function generateQR() {
  const text = qrInput.value.trim();

  if (!text) {
    showPlaceholder();
    return;
  }

  try {
    // Generate on canvas
    await QRCode.toCanvas(qrCanvas, text, {
      width: currentSize,
      margin: 2,
      color: {
        dark: fgColor.value,
        light: bgColor.value,
      },
      errorCorrectionLevel: 'M',
    });

    // Generate data URL for download
    currentDataUrl = await QRCode.toDataURL(text, {
      width: currentSize * 2, // 2x for crisp download
      margin: 2,
      color: {
        dark: fgColor.value,
        light: bgColor.value,
      },
      errorCorrectionLevel: 'M',
    });

    showQR();
  } catch (err) {
    console.error('QR generation error:', err);
    showPlaceholder();
  }
}

function showQR() {
  qrPlaceholder.classList.add('hidden');
  qrDisplay.classList.remove('hidden');
  btnDownload.disabled = false;
  btnCopy.disabled = false;

  // Re-trigger animation
  qrDisplay.style.animation = 'none';
  qrDisplay.offsetHeight; // force reflow
  qrDisplay.style.animation = '';
}

function showPlaceholder() {
  qrPlaceholder.classList.remove('hidden');
  qrDisplay.classList.add('hidden');
  btnDownload.disabled = true;
  btnCopy.disabled = true;
  currentDataUrl = '';
}

// Debounced input handler
function onInputChange() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(generateQR, 300);
}

// ============================
// Character Count
// ============================
function updateCharCount() {
  const len = qrInput.value.length;
  charCount.textContent = String(len);

  charCountWrap.classList.remove('warning', 'danger');
  if (len > 1800) {
    charCountWrap.classList.add('danger');
  } else if (len > 1500) {
    charCountWrap.classList.add('warning');
  }
}

// ============================
// Size Buttons
// ============================
sizeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    sizeBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentSize = parseInt(btn.dataset.size || '300', 10);
    if (qrInput.value.trim()) {
      generateQR();
    }
  });
});

// ============================
// Color Pickers
// ============================
fgColor.addEventListener('input', () => {
  fgColorValue.textContent = fgColor.value;
  onInputChange();
});

bgColor.addEventListener('input', () => {
  bgColorValue.textContent = bgColor.value;
  onInputChange();
});

// ============================
// Download
// ============================
btnDownload.addEventListener('click', () => {
  if (!currentDataUrl) return;

  const link = document.createElement('a');
  link.download = `qrcode-${Date.now()}.png`;
  link.href = currentDataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('QR code downloaded!');
});

// ============================
// Copy to Clipboard
// ============================
btnCopy.addEventListener('click', async () => {
  if (!currentDataUrl) return;

  try {
    const response = await fetch(currentDataUrl);
    const blob = await response.blob();
    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': blob }),
    ]);

    btnCopy.classList.add('copied');
    const originalHTML = btnCopy.innerHTML;
    btnCopy.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      Copied!
    `;

    setTimeout(() => {
      btnCopy.classList.remove('copied');
      btnCopy.innerHTML = originalHTML;
    }, 2000);
  } catch {
    // Fallback: open in new tab
    showToast('Clipboard not supported — right-click the QR to save');
  }
});

// ============================
// Toast Notification
// ============================
function showToast(message: string) {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// ============================
// Event Listeners
// ============================
qrInput.addEventListener('input', () => {
  updateCharCount();
  onInputChange();
});

// Handle paste event specifically for better UX
qrInput.addEventListener('paste', () => {
  // Using setTimeout to let the paste complete
  setTimeout(() => {
    updateCharCount();
    generateQR();
  }, 50);
});

// Focus the input on load
window.addEventListener('load', () => {
  qrInput.focus();
});
