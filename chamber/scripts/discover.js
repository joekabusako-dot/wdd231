import places from "../data/discover.mjs";
console.log(places);


const container = document.querySelector("#discover-cards");

places.forEach((place) => {
    const card = document.createElement("article");
    card.classList.add("discover-card");

    card.innerHTML = `
    <h2>${place.name}</h2>

    <figure>
    <img src="${place.image}" alt="${place.image}" loading = "lazy"
    </figure>

    <address>${place.address}</address>
    <p>${place.description}</p>


    <button type="button">Learn More</button>
    `;

    container.appendChild(card);
})