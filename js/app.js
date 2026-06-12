const $favContainer = document.querySelector(".favoris-container");
const $favForm = document.querySelector(".favoris-form");
const $title = document.querySelector("#titre");
const $url = document.querySelector("#url");
const $description = document.querySelector("#description");

const api = "http://10.69.4.8:8100/bookmarks";

async function getData() {
	const response = await fetch(api, {
		method: "GET",
		headers: {
			Authorization: "Bearer 2495022d236a639a59f3b149b6cf60eb",
		},
	});
	const result = await response.json();
	$favContainer.innerHTML = "";
	for (let i = 0; i < result.length; i++) {
		createLi(result[i].title, result[i].url, result[i].description);
	}
}

async function postData(titreContent, urlContent, descContent) {
	console.log(titreContent, urlContent, descContent);
	const response = await fetch(api, {
		method: "POST",
		headers: {
			Authorization: "Bearer 2495022d236a639a59f3b149b6cf60eb",
			"Content-Type": "application/json",     
		},
		body: JSON.stringify({
			title: titreContent,
			url: urlContent,
			description: descContent,
		}),
	});
}
$favForm.addEventListener("submit", (e) => {
	e.preventDefault();
	postData($title.value, $url.value, $description.value);
	getData();
});

function createLi(titleContent, urlContent, descContent) {
	const li = document.createElement("li");
	const title = document.createElement("a");
	const desc = document.createElement("p");
	title.setAttribute("href", urlContent);
	title.textContent = titleContent;
	desc.textContent = descContent;
	$favContainer.appendChild(li);
	li.appendChild(title);
	li.appendChild(desc);
}
