// Import our custom CSS
import '../scss/styles.scss'

// Import all of Bootstrap's JS
import * as bootstrap from 'bootstrap'

const filters = document.querySelectorAll('.filter')
const cards = document.querySelectorAll('.spot-card')

filters.forEach((button) => {
    button.addEventListener('click', () => {
        filters.forEach((item) => item.classList.remove('active'))
        button.classList.add('active')

        const filter = button.dataset.filter
        cards.forEach((card) => {
            card.hidden = filter !== 'all' && card.dataset.region !== filter
        })
    })
})

document.querySelectorAll('.heart').forEach((button) => {
    button.addEventListener('click', () => {
        button.classList.toggle('liked')
        button.setAttribute('aria-pressed', button.classList.contains('liked').toString())
    })
})