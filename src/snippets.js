const baseUrl = 'https://www.forverkliga.se/JavaScript/api/api-snippets.php'
const latestUrl = baseUrl + '?latest'

const btnLatest = document.querySelector('#latest-snippets')
const snippetDisplay = document.querySelector('#snippet-display')



btnLatest.addEventListener('click', async () => {
	btnLatest.disabled = true
	try {
		const response = await fetch(latestUrl)
		const data = await response.json()

		console.log('Data from server: ', data)
		displayLatestSnippets(data)

	} catch(error) {
		console.log('Något gick fel! Error message: ', error.message)
	} finally {
		btnLatest.disabled = false
	}
})

function displayLatestSnippets(snippets) {
	snippets.forEach(snippet => {
		let code = document.createElement('code')
		code.textContent = snippet.content
		// TODO: skapa ett container-element så vi kan visa mer information än bara "content"

		snippetDisplay.append(code)
	})
}

/*
Snippet object example:
{
	content: "NodeTestContent_1760266184036",
	id: 1568,
	is_reported: 0,
	score: 0,
	tags: "",
	title: "NodeTestTitle_1760266184036",
	upload_dt: "2025-10-12 10:49:47"
}
*/