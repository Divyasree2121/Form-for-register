// Function to toggle dark and light mode
const modeToggleBtn = document.querySelector('.mode-toggle');
const htmlElement = document.documentElement;

// Check if there's a saved mode in localStorage (so it remembers the mode after refresh)
if(localStorage.getItem('theme') === 'dark') {
  htmlElement.classList.add('dark');
}

// Toggle the mode when the button is clicked
modeToggleBtn.addEventListener('click', () => {
  htmlElement.classList.toggle('dark');

  // Save the mode to localStorage
  if (htmlElement.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

// Add fade-in animation when the page loads
window.addEventListener('load', () => {
  const container = document.querySelector('.container');
  container.classList.add('fade-in');
});

// Add scale animation on button hover
const button = document.querySelector('.btn-primary');
button.addEventListener('mouseenter', () => {
  button.classList.add('scale-up');
});
button.addEventListener('mouseleave', () => {
  button.classList.remove('scale-up');
});
