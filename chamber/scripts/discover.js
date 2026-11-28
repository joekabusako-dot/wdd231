import  places  from "../data/discover.mjs";
console.log(places);


const container = document.querySelector("#discover-cards");

places.forEach((place) => {
    const card = document.createElement("article");
    card.classList.add("discover-card");

    card.innerHTML = `
    <h2>${place.name}</h2>
    
    <figure>
    </figure>
    `
})