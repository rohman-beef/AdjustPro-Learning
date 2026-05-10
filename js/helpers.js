function formatRupiah(num) {
  if (!num && num !== 0) return '';
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}

function parseNumber(str) {
  if (!str) return 0;
  return Number(String(str).replace(/[^0-9]/g, '')) || 0;
}

function toast(msg, type = 'success') {
  const el = document.createElement('div');
  const bg = type === 'success' ? 'bg-sage' : type === 'error' ? 'bg-brick' : 'bg-navy';
  el.className = `fixed top-6 right-6 ${bg} text-cream px-6 py-3 font-semibold z-50 brutal-shadow-sm fade-in`;
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}