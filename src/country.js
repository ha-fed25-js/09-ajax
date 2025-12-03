// API URL
const url = 'https://forverkliga.se/JavaScript/api/simple.php?world'

const countryBtn = document.querySelector('#country-btn')

countryBtn.addEventListener('click', async () => {
	try {
		const response = await fetch(url)
		const data = await response.json()

		// console.log('Data from server: ', data)
		handleCountryList(data)

	} catch(error) {
		console.log('Något gick fel! Error message: ', error.message)
	}
})

// Uppgifterna ska lösas med higher order functions: forEach, filter, find, map (reduce, some, every)
function handleCountryList(countries) {
	const countryNameList = document.querySelector('#country-names')
	const answer1 = document.querySelector('#answer-1')
	const answer2 = document.querySelector('#answer-2')
	const answer3 = document.querySelector('#answer-3')

	// b
	let african = countries.find(country => country.continent === 'Africa')
	if( african ) {
		answer1.textContent = `Första afrikanska landet är: ` + african.name
	} else {
		answer1.textContent = 'Det finns inga afrikanska länder i datan.'
	}

	// c
	let australia = countries.find(country => country.name === 'Australia')
	if( australia ) {
		let womenCount = Math.round(australia.pFemale * australia.population)
		answer2.textContent = `Det finns ${womenCount} kvinnor i Australien.`
	} else {
		answer2.textContent = `Tyvärr, Australien finns inte ;(`
	}

	// d
	let populations = countries.map(country => {
		let womenCount = Math.round(country.pFemale * country.population)
		let menCount = country.population - womenCount
		return {
			name: country.name,
			men: menCount,
			women: womenCount
		}
	})
	console.log('Befolkningsmängd:', populations)

	// e: filter + reduce
	let europePopulation = countries
		.filter(country => country.continent === 'Europe')
		.reduce( (acc, currentCountry) => acc + currentCountry.population, 0 )
	answer3.textContent = `Det bor ${europePopulation} personer i Europa.`

	// a
	// Töm listan på innehåll
	countryNameList.innerHTML = ''
	countries.forEach(country => {
		const li = document.createElement('li')
		li.textContent = country.name
		countryNameList.append(li)
	})
}
/*
Ett country-objekt:
{
	continent: "Europe",
	name: "United Kingdom",
	pFemale: 0.508,
	population: 65270121
}

a Skriv ut namnet på alla länder. (Här kan du använda forEach.)
b Vilket är första afrikanska landet i datan?
c Hur många kvinnor finns det i Australien?
d Gör en ny lista som innehåller egenskaperna "name", "men" och "women" med hjälp av map.
e Hur många bor det sammanlagt i Europa?
f Hitta första landet som har över 100 miljoner invånare.
g Finns det något land med färre än 49% kvinnor?
h Hur många bor det på Island?
*/
