/* =========================================
   HAMBURGER MENÜ
========================================= */
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".navbar ul");
const navLinks = document.querySelectorAll(".navbar ul li a");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
        });
    });
}

/* =========================================
   ACCORDION / LENYÍLÓ SZOLGÁLTATÁSOK
========================================= */
const accordionButtons = document.querySelectorAll(".accordion-header");

function refreshAccordionHeight(accordionContent) {
    if (!accordionContent) return;
    const parentHeader = accordionContent.previousElementSibling;
    if (parentHeader && parentHeader.classList.contains("active")) {
        accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
    }
}

accordionButtons.forEach((button) => {
    button.addEventListener("click", () => {
        button.classList.toggle("active");
        const content = button.nextElementSibling;
        if (!content) return;

        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});

/* =========================================
   VISSZA A TETEJÉRE GOMB
========================================= */
const topButton = document.getElementById("topBtn");

if (topButton) {
    window.addEventListener("scroll", () => {
        topButton.style.display = window.scrollY > 400 ? "block" : "none";
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });
}

/* =========================================
   SCROLL ANIMÁCIÓ
========================================= */
const animatedElements = document.querySelectorAll("section");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    });

    animatedElements.forEach((element) => {
        element.classList.add("fade-in");
        observer.observe(element);
    });
} else {
    animatedElements.forEach((element) => element.classList.add("show"));
}

/* =========================================
   AKTÍV MENÜPONT GÖRGETÉSKOR
========================================= */
window.addEventListener("scroll", () => {
    let current = "";

    animatedElements.forEach((section) => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id") || "";
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (current && link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

/* =========================================
   LOGÓ MODÁL
========================================= */
function openLogo() {
    const logoModal = document.getElementById("logoModal");
    if (logoModal) {
        logoModal.style.display = "flex";
    }
}

function closeLogo() {
    const logoModal = document.getElementById("logoModal");
    if (logoModal) {
        logoModal.style.display = "none";
    }
}

/* =========================================
   ÁRLISTA LAPOZÁS
========================================= */
let currentPrice = 0;
const pricePages = document.querySelectorAll(".price-page");
const pageNumber = document.getElementById("pageNumber");

function showPrice() {
    if (!pricePages.length) return;

    pricePages.forEach((page) => page.classList.remove("active"));
    pricePages[currentPrice].classList.add("active");

    if (pageNumber) {
        pageNumber.textContent = `${currentPrice + 1} / ${pricePages.length}`;
    }
}

function nextPrice() {
    if (!pricePages.length) return;
    currentPrice = (currentPrice + 1) % pricePages.length;
    showPrice();
}

function prevPrice() {
    if (!pricePages.length) return;
    currentPrice = (currentPrice - 1 + pricePages.length) % pricePages.length;
    showPrice();
}

showPrice();

/* =========================================
   KEZELÉSEK BELSŐ LENYITÁS
========================================= */
const treatmentButtons = document.querySelectorAll(".treatment-title");

treatmentButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const text = button.nextElementSibling;
        if (!text) return;

        text.classList.toggle("show");
        const parentAccordion = button.closest(".accordion-content");

        if (parentAccordion) {
            refreshAccordionHeight(parentAccordion);
            setTimeout(() => refreshAccordionHeight(parentAccordion), 460);
        }
    });
});

/* =========================================
   GALÉRIA KÉP NAGYÍTÁS
========================================= */
let galleryImages = [];
let currentImage = 0;

function syncGalleryImages() {
    galleryImages = Array.from(document.querySelectorAll(".gallery img"));
}

function openImage(img) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    if (!modal || !modalImg || !img) return;

    if (!galleryImages.length) {
        syncGalleryImages();
    }

    const foundIndex = galleryImages.indexOf(img);
    currentImage = foundIndex >= 0 ? foundIndex : 0;

    modalImg.src = img.currentSrc || img.src;
    modalImg.alt = img.alt || "Nagyított kép";
    modal.classList.add("show");
}

function closeImage() {
    const modal = document.getElementById("imageModal");
    if (modal) {
        modal.classList.remove("show");
    }
}

function nextImage() {
    if (!galleryImages.length) return;
    currentImage = (currentImage + 1) % galleryImages.length;
    const modalImg = document.getElementById("modalImage");
    if (modalImg) {
        modalImg.src = galleryImages[currentImage].currentSrc || galleryImages[currentImage].src;
    }
}

function prevImage() {
    if (!galleryImages.length) return;
    currentImage = (currentImage - 1 + galleryImages.length) % galleryImages.length;
    const modalImg = document.getElementById("modalImage");
    if (modalImg) {
        modalImg.src = galleryImages[currentImage].currentSrc || galleryImages[currentImage].src;
    }
}

const imageModal = document.getElementById("imageModal");
if (imageModal) {
    imageModal.addEventListener("click", (e) => {
        if (e.target === imageModal) {
            closeImage();
        }
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeImage();
        closeLogo();
    }
});

window.addEventListener("DOMContentLoaded", syncGalleryImages);

/* =========================================
   INSTAGRAM WIDGET FELIRATOK MAGYARÍTÁSA
========================================= */
function translateInstagramWidget() {
    const container = document.getElementById("instagram");
    if (!container) return;

    container.querySelectorAll("button, a, span").forEach((el) => {
        if (el.childElementCount === 0) {
            const text = el.textContent.trim();
            if (text === "Follow") el.textContent = "Követés";
            if (text === "Show more") el.textContent = "További bejegyzések";
        }
    });
}

setTimeout(translateInstagramWidget, 2000);