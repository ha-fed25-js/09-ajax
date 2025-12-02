
const lat = 57.6731597
const lng = 11.8813048
const url = `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}`

const sunBtn = document.querySelector('#sun-btn')
const pResult = document.querySelector('#result-school')

sunBtn.addEventListener('click', async () => {
	try {
		const response = await fetch(url)
		// console.log('Svar från servern:', response)
		// console.log('Serverns statuskod: ', response.status)
		const data = await response.json()
	
		// console.log('Datan är:', data)
		const sunrise = data.results.sunrise
		const sunset = data.results.sunset
		// console.log(`Sunrise: ${sunrise}, sunset: ${sunset}`)
		pResult.textContent = `Idag gick solen upp klockan ${sunrise} och förväntas gå ner klockan ${sunset}.`
	}
	catch(error) {
		pResult.textContent = `Något gick fel! Försök igen senare.`
	}
})

