const hamburger = document.querySelector('.navbar__hamburger')
const navLinks = document.getElementById('nav-links')

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.getAttribute('aria-expanded') === 'true'
  hamburger.setAttribute('aria-expanded', String(!isOpen))
  navLinks.classList.toggle('is-open')
})

// Close mobile menu when an anchor link is tapped
navLinks.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.setAttribute('aria-expanded', 'false')
    navLinks.classList.remove('is-open')
  })
})
