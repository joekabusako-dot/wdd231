/*
 * Responsible for handling the navigation menu toggle functionality.
 */

document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector("#menu");
    const navigation = document.querySelector("#main-navigation");

    // Stop if the required elements do not exist
    if (!menuButton || !navigation) {
        return;
    }

    // Open and close the mobile navigation
    function toggleMenu() {
        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuButton.textContent = isOpen ? "✕" : "☰";
    }

    menuButton.addEventListener("click", toggleMenu);

    // Close the menu after selecting a navigation link
    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
            menuButton.textContent = "☰";
        });
    });

    // Close the menu when switching to desktop screen size
    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            navigation.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
            menuButton.textContent = "☰";
        }
    });
});


/*
 * Responsible for handling the navigation menu toggle functionality.
 */

document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector("#menu");
    const navigation = document.querySelector("#main-navigation");

    // Stop if the required elements do not exist
    if (!menuButton || !navigation) {
        return;
    }

    // Highlight the current page
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    navigation.querySelectorAll("a").forEach((link) => {
        const linkPage = link.getAttribute("href").split("/").pop();

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });

    // Open and close the mobile navigation
    function toggleMenu() {
        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuButton.textContent = isOpen ? "✕" : "☰";
    }

    menuButton.addEventListener("click", toggleMenu);

    // Close the menu after selecting a navigation link
    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
            menuButton.textContent = "☰";
        });
    });

    // Close the menu when switching to desktop screen size
    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            navigation.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
            menuButton.textContent = "☰";
        }
    });
});