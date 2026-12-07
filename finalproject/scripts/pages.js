/*
 IVITI CONSTRUCTION & ENGINEERING
 PAGE-SPECIFIC FUNCTIONALITIES
 */

const DATA_URL = "data/pages.json";

document.addEventListener("DOMContentLoaded", () => {
    updateFooterYear();
    updateLastModified();
    loadPageData();
    initializeContactForm();
});

/* date in the footer  */

function updateFooterYear() {
    const currentYear = new Date().getFullYear();

    document.querySelectorAll(
        "#currentyear, .current-year"
    ).forEach((element) => {
        element.textContent = currentYear;
    });
}

function updateLastModified() {
    const element = document.querySelector("#lastModified");

    if (element) {
        element.textContent =
            `Last modified: ${document.lastModified}`;
    }
}

/* Load json file data  */

async function loadPageData() {
    const page = document.body.dataset.page;

    if (!page) {
        console.warn("Missing data-page attribute.");
        return;
    }

    try {
        const response = await fetch(DATA_URL);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (page === "about") {
            displayValues(data.about.values);
        }

        if (page === "service") {
            displayServices(data.services);
        }

    } catch (error) {
        console.error("Page data loading error:", error);
        displayLoadingError(page);
    }
}

/*Display company values */

function displayValues(values) {
    const container = document.querySelector("#values-container");

    if (!container) {
        console.warn("Values container not found.");
        return;
    }

    container.innerHTML = "";

    values.forEach((value) => {
        const article = document.createElement("article");
        article.classList.add("value-card");

        const heading = document.createElement("h3");
        heading.textContent = value.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = value.description;

        article.append(heading, paragraph);
        container.appendChild(article);
    });
}

/* Display services */

function displayServices(services) {
    displayServiceCategory(
        services.civil,
        "#civil-services"
    );

    displayServiceCategory(
        services.software,
        "#software-services"
    );
}

/* Display service category */

function displayServiceCategory(services, selector) {
    const container = document.querySelector(selector);

    if (!container) {
        console.warn(`Container not found: ${selector}`);
        return;
    }

    container.innerHTML = "";

    services.forEach((service) => {
        const article = document.createElement("article");
        article.classList.add("service-card");

        // Service image
        if (service.image) {
            const image = document.createElement("img");

            image.src = service.image;
            image.alt = service.alt || service.title;
            image.loading = "lazy";

            article.appendChild(image);
        }

        // Service title
        const heading = document.createElement("h3");
        heading.textContent = service.title;

        // Service description
        const paragraph = document.createElement("p");
        paragraph.textContent = service.description;

        article.append(heading, paragraph);

        // Service features
        if (Array.isArray(service.features)) {
            const featureList = document.createElement("ul");

            service.features.forEach((feature) => {
                const item = document.createElement("li");
                item.textContent = feature;
                featureList.appendChild(item);
            });

            article.appendChild(featureList);
        }

        container.appendChild(article);
    });
}

/* Display loading error */

function displayLoadingError(page) {
    let containers = [];

    if (page === "about") {
        containers = [
            document.querySelector("#values-container")
        ];
    }

    if (page === "service") {
        containers = [
            document.querySelector("#civil-services"),
            document.querySelector("#software-services")
        ];
    }

    containers.forEach((container) => {
        if (container) {
            container.textContent =
                "Unable to load content. Please try again later.";
        }
    });
}

/* Contact form */

function initializeContactForm() {
    const contactForm = document.querySelector("#contact-form");
    const formStatus = document.querySelector("#form-status");

    if (!contactForm) return;

    contactForm.addEventListener("submit", (event) => {
        if (!contactForm.checkValidity()) {
            event.preventDefault();
            contactForm.reportValidity();

            if (formStatus) {
                formStatus.textContent =
                    "Please complete all required fields correctly.";
            }

            return;
        }

        if (formStatus) {
            formStatus.textContent =
                "Your form is being submitted...";
        }
    });
}