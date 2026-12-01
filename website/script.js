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

// Tap or click a photo to open it in a full-screen viewer.
(() => {
    const imageSelector = ".gallery-item img, .project-art-image, .about-image, .hero-image";
    const images = Array.from(document.querySelectorAll(imageSelector));
    if (!images.length) return;

    const dialog = document.createElement("dialog");
    dialog.className = "image-viewer";
    dialog.setAttribute("aria-label", "Image viewer");
    dialog.innerHTML = `
        <div class="image-viewer-panel">
            <button class="image-viewer-close" type="button" aria-label="Close image viewer">&times;</button>
            <button class="image-viewer-nav image-viewer-prev" type="button" aria-label="Previous image">&#8249;</button>
            <figure class="image-viewer-figure">
                <img class="image-viewer-photo" alt="">
                <figcaption class="image-viewer-caption"></figcaption>
            </figure>
            <button class="image-viewer-nav image-viewer-next" type="button" aria-label="Next image">&#8250;</button>
            <p class="image-viewer-count" aria-live="polite"></p>
            <p class="image-viewer-hint">Use the arrow keys to browse · Esc to close</p>
        </div>
    `;
    document.body.appendChild(dialog);

    const viewerPhoto = dialog.querySelector(".image-viewer-photo");
    const caption = dialog.querySelector(".image-viewer-caption");
    const count = dialog.querySelector(".image-viewer-count");
    const closeButton = dialog.querySelector(".image-viewer-close");
    const previousButton = dialog.querySelector(".image-viewer-prev");
    const nextButton = dialog.querySelector(".image-viewer-next");
    let activeIndex = 0;
    let lastFocused = null;

    function showImage(index) {
        activeIndex = (index + images.length) % images.length;
        const source = images[activeIndex];
        viewerPhoto.src = source.currentSrc || source.src;
        viewerPhoto.alt = source.alt || "Enlarged website image";
        caption.textContent = source.alt || source.closest("article, figure")?.querySelector("h3")?.textContent || "";
        count.textContent = `${activeIndex + 1} / ${images.length}`;
    }

    function openViewer(index) {
        lastFocused = document.activeElement;
        showImage(index);
        if (!dialog.open) dialog.showModal();
        closeButton.focus();
    }

    images.forEach((img, index) => {
        img.classList.add("image-viewer-trigger");
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", `View image: ${img.alt || "open image"}`);
        img.addEventListener("click", () => openViewer(index));
        img.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openViewer(index);
            }
        });
    });

    previousButton.addEventListener("click", () => showImage(activeIndex - 1));
    nextButton.addEventListener("click", () => showImage(activeIndex + 1));
    closeButton.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showImage(activeIndex - 1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showImage(activeIndex + 1);
        }
    });
    dialog.addEventListener("close", () => {
        if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    });
})();
