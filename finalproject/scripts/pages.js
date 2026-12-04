/* =========================================
   IVITI CONSTRUCTION & ENGINEERING
   Shared About and Services JavaScript
========================================= */

const DATA_URL = "data/pages.json";

/* 1. INITIALIZE THE WEBSITE */

document.addEventListener("DOMContentLoaded", () => {
    initializeNavigation();
    updateFooterYear();
    loadPageData();
});

/* 2. RESPONSIVE NAVIGATION */

function initializeNavigation() {
    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    if (!menuToggle || !navigation) return;

    menuToggle.addEventListener("click", () => {
        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        navigation.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-label",
            isExpanded ? "Open navigation menu" : "Close navigation menu"
        );
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });
}

/* 3. FOOTER YEAR */

function updateFooterYear() {
    const yearElement = document.querySelector(".current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

/* 4. FETCH PAGE DATA */

async function loadPageData() {
    const page = document.body.dataset.page;

    if (!page) return;

    try {
        const response = await fetch(DATA_URL);

        if (!response.ok) {
            throw new Error(
                `Failed to load page data: HTTP ${response.status}`
            );
        }

        const data = await response.json();

        if (page === "about") {
            displayValues(data.about.values);
        }

        if (page === "services") {
            displayServices(data.services.civil, "civil-services");
            displayServices(data.services.software, "software-services");
        }

    } catch (error) {
        console.error("Page data loading error:", error);
        displayLoadingError();
    }
}

/* 5. DISPLAY ABOUT PAGE VALUES */

function displayValues(values) {
    const container = document.querySelector("#values-container");

    if (!container) return;

    if (!Array.isArray(values) || values.length === 0) {
        container.innerHTML =
            '<p class="error-message">No values are currently available.</p>';
        return;
    }

    const fragment = document.createDocumentFragment();

    values.forEach((value, index) => {
        const article = document.createElement("article");
        article.classList.add("value-card");

        const number = document.createElement("span");
        number.classList.add("eyebrow");
        number.textContent = `CORE VALUE 0${index + 1}`;

        const heading = document.createElement("h3");
        heading.textContent = value.title;

        const description = document.createElement("p");
        description.textContent = value.description;

        article.append(number, heading, description);
        fragment.append(article);
    });

    container.replaceChildren(fragment);
}

/* 6. DISPLAY SERVICES */

function displayServices(services, containerId) {
    const container = document.getElementById(containerId);

    if (!container) return;

    if (!Array.isArray(services) || services.length === 0) {
        container.innerHTML =
            '<p class="error-message">No services are currently available.</p>';
        return;
    }

    const fragment = document.createDocumentFragment();

    services.forEach(service => {
        const article = document.createElement("article");
        article.classList.add("service-card");

        const image = document.createElement("img");
        image.src = service.image;
        image.alt = service.alt;
        image.loading = "lazy";
        image.width = 600;
        image.height = 400;

        image.addEventListener("error", () => {
            image.hidden = true;
        }, { once: true });

        const content = document.createElement("div");
        content.classList.add("service-card-content");

        const heading = document.createElement("h3");
        heading.textContent = service.title;

        const description = document.createElement("p");
        description.textContent = service.description;

        const featureList = document.createElement("ul");

        service.features.forEach(feature => {
            const item = document.createElement("li");
            item.textContent = feature;
            featureList.append(item);
        });

        const link = document.createElement("a");
        link.classList.add("service-link");
        link.href = `index.html#contact`;
        link.textContent = "Discuss This Service →";
        link.setAttribute(
            "aria-label",
            `Contact ICE about ${service.title}`
        );

        content.append(
            heading,
            description,
            featureList,
            link
        );

        article.append(image, content);
        fragment.append(article);
    });

    container.replaceChildren(fragment);
}

/* 7. DISPLAY LOADING ERRORS */

function displayLoadingError() {
    const containers = [
        "#values-container",
        "#civil-services",
        "#software-services"
    ];

    containers.forEach(selector => {
        const container = document.querySelector(selector);

        if (container) {
            const message = document.createElement("p");
            message.classList.add("error-message");
            message.textContent =
                "We are unable to load this content at the moment. Please try again later.";

            container.replaceChildren(message);
        }
    });
}

initializeContactForm();

/* Contact form validation */

function initializeContactForm() {
    const form = document.querySelector("#contact-form");
    const status = document.querySelector("#form-status");

    if (!form || !status) return;

    form.addEventListener("submit", (event) => {
        if (!form.checkValidity()) {
            event.preventDefault();
            form.reportValidity();
            return;
        }

        status.textContent =
            "Your inquiry is being prepared for submission.";

        status.classList.add("success-message");
    });
}