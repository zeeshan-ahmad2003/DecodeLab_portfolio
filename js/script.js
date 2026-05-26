// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', function() {
  navLinks.classList.toggle('active');
});

// Close menu when a link is clicked
const links = document.querySelectorAll('.nav-links a');
links.forEach(function(link) {
  link.addEventListener('click', function() {
    navLinks.classList.remove('active');
  });
});