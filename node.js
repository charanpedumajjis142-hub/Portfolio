// Highlight navigation clicks
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function() {
    document.querySelectorAll('nav ul li a').forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

// Download Resume Button
document.querySelectorAll('.btn').forEach(btn => {
  if (btn.textContent.trim().toLowerCase() === 'download') {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      window.open('resume.pdf', '_blank'); // Change 'resume.pdf' to your actual file
    });
  }
});
