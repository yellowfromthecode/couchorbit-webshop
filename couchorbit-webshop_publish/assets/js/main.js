'use strict';
// All simulations run locally; no network requests, payment or form submission.
const $ = (selector) => document.querySelector(selector);
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  let count = 0;
  document.querySelectorAll('[data-tier]').forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.tier !== filter;
    if (!card.hidden) count++;
  });
  $('#filter-status').textContent = `${count} Spiele`;
}));
$('[data-demo-download]')?.addEventListener('click', () => {
  $('#download-status').textContent = 'Download simuliert. Es wird keine ausführbare Datei bereitgestellt.';
});
$('#checkout')?.addEventListener('submit', event => {
  event.preventDefault();
  $('#edition-status').textContent = 'Legendary Edition – freigeschaltet (Demo)';
  $('#purchase-status').textContent = 'Kauf erfolgreich simuliert. Keine Zahlung erfolgt.';
});
$('#reset-purchase')?.addEventListener('click', () => {
  $('#checkout').reset();
  $('#edition-status').textContent = 'Free Edition';
  $('#purchase-status').textContent = 'Simulation zurückgesetzt.';
});
$('#contact')?.addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.reset();
  $('#contact-status').textContent = 'Versand simuliert. Es wurde keine Nachricht übermittelt.';
});
const cookies = $('#cookies');
if (cookies) {
  document.querySelectorAll('[data-consent]').forEach(button => button.addEventListener('click', () => {
    const accept = button.dataset.consent === 'all';
    cookies.elements.analytics.checked = accept;
    cookies.elements.marketing.checked = accept;
    $('#cookie-status').textContent = accept ? 'Alle optionalen Kategorien ausgewählt (Demo).' : 'Optionale Kategorien abgelehnt (Demo).';
  }));
  cookies.addEventListener('submit', event => {
    event.preventDefault();
    $('#cookie-status').textContent = 'Auswahl für diese Seitenansicht übernommen (Demo).';
  });
}
document.querySelectorAll('form button[type="submit"]').forEach(button => { button.disabled = false; });
