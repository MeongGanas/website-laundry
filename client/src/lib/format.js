// Intl formatters are expensive to construct, so build them once.
const rupiahFormat = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
const dateFormat = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

export function formatRupiah(amount) {
  const formatted = rupiahFormat.format(amount || 0);
  // Normalize non-breaking spaces (\u00A0 and \u202F) to regular ASCII space
  return formatted.replace(/[\u00A0\u202F]/g, ' ');
}

export function formatDate(dateString) {
  if (!dateString) return '-';
  const date = new Date(dateString);
  const formatted = dateFormat.format(date);
  // Normalize non-breaking spaces
  return formatted.replace(/[\u00A0\u202F]/g, ' ');
}

export function formatWhatsAppPhone(phone) {
  if (!phone) return '';
  let cleaned = String(phone).replace(/[^0-9]/g, '');
  if (cleaned.startsWith('0')) {
    cleaned = '62' + cleaned.slice(1);
  }
  return cleaned;
}
