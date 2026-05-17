const statusText = document.getElementById("status");
const container = document.getElementById("movieContainer");

async function searchMovie() {

    const query = document.getElementById("searchInput").value;

    // validation
    if (query === "") {
        statusText.textContent = "Please enter movie name!";
        return;
    }

    try {
        statusText.textContent = "Loading...";
        container.innerHTML = "";

        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
        const data = await response.json();

        if (data.length === 0) {
            statusText.textContent = "Movie is not found";
            return;
        }

        statusText.textContent = "";

        data.forEach(item => {
            const movie = item.show;

            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <img src="${movie.image ? movie.image.medium : ''}">
                <h3>${movie.name}</h3>
                <p>${movie.premiered || "N/A"}</p>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        statusText.textContent = "Error fetching data";
    }
}