// Minimal JS: enhance keyboard UX and add a simple "read more" progressive enhancement.
// Keep JS unobtrusive — component works fine without JS.


document.addEventListener('DOMContentLoaded', () => {
const cards = document.querySelectorAll('.testimonials__card');


// Allow Enter / Space to toggle a subtle aria-expanded state for each card
cards.forEach(card => {
card.addEventListener('keydown', (e) => {
if (e.key === 'Enter' || e.key === ' ') {
e.preventDefault();
const expanded = card.getAttribute('aria-expanded') === 'true';
card.setAttribute('aria-expanded', (!expanded).toString());
card.classList.toggle('is-expanded');
}
});
});
});