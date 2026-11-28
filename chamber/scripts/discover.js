import places from "../data/discover.mjs";
console.log(places);


const container = document.querySelector("#discover-cards");

places.forEach((place, index) => {
    const card = document.createElement("article");
    card.classList.add("discover-card",`card-${index+1}`);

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

const visitMessage = document.querySelector("#visit-message");

const now = Date.now();
const lastVisit = localStorage.getItem("lastVisit");

if (!lastVisit) {
    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    const elapsed = now - Number(lastVisit);
    const oneDay = 24 * 60 * 60 * 1000;

    if (elapsed < oneDay) {
        visitMessage.textContent =
            "Back so soon! Awesome!";
    } else {
        const days = Math.floor(elapsed / oneDay);

        visitMessage.textContent =
            `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
    }
}

localStorage.setItem("lastVisit", now);