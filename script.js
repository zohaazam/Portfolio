// Update footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Dark Mode Toggle
const toggleDark = document.getElementById('toggle-dark');
toggleDark.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleDark.textContent = document.body.classList.contains('dark') ? '☀' : '🌙';
});

// Section fade-in on scroll
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.3 });
sections.forEach(section => observer.observe(section));

// Contact form validation
const form = document.getElementById('contact-form');
const msg = document.getElementById('form-msg');
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !message) {
    msg.textContent = "Please fill out all fields.";
    msg.className = "text-red-500";
    return;
  }
  msg.textContent = "Message sent successfully! Zoha will contact you soon.";
  msg.className = "text-green-600";
  form.reset();
});