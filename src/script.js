const btn = document.getElementById('mobile-menu-button')
const menu = document.getElementById('mobile-menu')
const hamburgerIcon = document.getElementById('hamburger-icon')
const closeIcon = document.getElementById('close-icon')

btn.addEventListener('click', () => {
  menu.classList.toggle('-translate-y-[450px]')
  hamburgerIcon.classList.toggle('hidden')
  closeIcon.classList.toggle('hidden')
})

// Menutup menu saat salah satu link diklik
const navLinks = menu.querySelectorAll('a')
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.toggle('-translate-y-[450px]')
    hamburgerIcon.classList.remove('hidden')
    closeIcon.classList.add('hidden')
  })
})
