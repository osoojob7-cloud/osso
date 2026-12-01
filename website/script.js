const contactEmail = "osoojob7@gmail.com";
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
const contactForm = document.querySelector("#contact-form");

function closeNavigation() {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
}

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNavigation();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeNavigation();
        menuButton.focus();
    }
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;

    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Project enquiry from ${formData.get("name")}`);
    const body = encodeURIComponent(
        `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\nProject: ${formData.get("project-type")}\n\n${formData.get("brief")}`
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("has-reveal");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => revealObserver.observe(element));
}
