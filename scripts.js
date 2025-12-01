document.addEventListener('DOMContentLoaded', () => {
	const buttons = document.querySelectorAll('.main__but')
	const items = document.querySelectorAll('.main__item')
	const searchInput = document.querySelector('.main__input')

	// ----- Подсчёт количества карточек по категориям -----
	function updateCounts() {
		buttons.forEach((btn) => {
			const category = btn.querySelector('p').textContent.trim().toLowerCase()
			const span = btn.querySelector('span')

			let count

			if (category === 'all') {
				count = items.length
			} else {
				count = [...items].filter((item) => {
					const cat = item
						.querySelector('.main__category')
						.textContent.trim()
						.toLowerCase()
					return cat === category
				}).length
			}

			span.textContent = count
		})
	}

	updateCounts()

	// ----- Функция фильтрации -----
	function filterItems() {
		const activeBtn = document.querySelector('.main__but.active')
		const activeCategory = activeBtn
			.querySelector('p')
			.textContent.trim()
			.toLowerCase()
		const searchValue = searchInput.value.trim().toLowerCase()

		items.forEach((item) => {
			const itemCategory = item
				.querySelector('.main__category')
				.textContent.trim()
				.toLowerCase()

			const title = item
				.querySelector('.main__title')
				.textContent.trim()
				.toLowerCase()

			// Проверки условий
			const matchCategory =
				activeCategory === 'all' || activeCategory === itemCategory
			const matchSearch = title.includes(searchValue)

			// Показываем/скрываем
			if (matchCategory && matchSearch) {
				item.style.display = 'flex'
			} else {
				item.style.display = 'none'
			}
		})
	}

	// ----- Клик по кнопкам -----
	buttons.forEach((btn) => {
		btn.addEventListener('click', () => {
			buttons.forEach((b) => b.classList.remove('active'))
			btn.classList.add('active')

			filterItems()
		})
	})

	// ----- Поиск -----
	searchInput.addEventListener('input', () => {
		filterItems()
	})
})
