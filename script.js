// Simple cart interaction
document.querySelectorAll('.card .btn').forEach(button => {
  button.addEventListener('click', () => {
    alert('Added to cart!');
  });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});