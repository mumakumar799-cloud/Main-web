"use strict";

/*==========================================
  PART 1 : BASE SETUP
==========================================*/

const booksContainer = document.getElementById("booksContainer");

const bookLoader = document.getElementById("book-loader");

const imageViewer = document.getElementById("imageViewer");

const viewerImage = document.getElementById("viewerImage");

const viewerClose = document.getElementById("viewerClose");

let currentBookIndex = 0;

let touchStartX = 0;

let touchEndX = 0;

/*==========================================
  PART 2 : CREATE BOOK CARD
==========================================*/

function createBookCard(book) {

    return `

<div class="book-card">

    <div class="book-cover-wrap">

    <img
        src="${book.cover}"
        alt="${book.title}"
        class="book-cover">

</div>

   <div class="book-details">

    <span class="book-category">
        ${book.category}
    </span>

    <h2 class="book-title">
        ${book.title}
    </h2>

        <p class="book-subtitle">
            ${book.subtitle}
        </p>

        <p class="book-price">
            ${book.price}
        </p>

        <div class="book-footer">

            <div class="book-rating-box">

                <div class="book-rating">

    <div class="rating-stars">

        <span class="rating-star full">★</span>
        <span class="rating-star full">★</span>
        <span class="rating-star full">★</span>
        <span class="rating-star full">★</span>

        <span class="rating-star half">
            <span class="empty-star">☆</span>
            <span class="half-fill">★</span>
        </span>

    </div>

    <span class="rating-number">
        ${book.rating}
    </span>

</div>

                <span class="book-readers">
                    ${book.readers}
                </span>

            </div>

            <a
            href="${book.link}"
            class="view-btn">
            VIEW BOOK
            </a>

        </div>

    </div>

</div>

`;

}

/*==========================================
  PART 3 : RENDER BOOKS
==========================================*/

function renderBooks() {

    booksContainer.innerHTML = books
        .map(createBookCard)
        .join("");

}

function showBooks() {

    booksContainer.style.opacity = "1";

    booksContainer.style.transform = "translateY(0)";

}

function hideBookLoader() {

    bookLoader.style.opacity = "0";

    setTimeout(() => {

        bookLoader.style.display = "none";

        showBooks();

    }, 350);

}

/*==========================================
  PART 4 : BOOK INITIALIZATION
==========================================*/

function initializeBooks() {

    renderBooks();

    if (sessionStorage.getItem("booksLoaded")) {

        bookLoader.style.display = "none";

        showBooks();

        return;

    }

    setTimeout(() => {

        sessionStorage.setItem("booksLoaded", "true");

        hideBookLoader();

    }, 700);

}

document.addEventListener("DOMContentLoaded", () => {

    initializeBooks();

});

/*==========================================
  PART 5 : VIEW BUTTON
==========================================*/

document.addEventListener("click", (event) => {

    const viewButton = event.target.closest(".view-btn");

    if (!viewButton) {
        return;
    }

    event.preventDefault();

    sessionStorage.setItem(
        "scrollPosition",
        window.scrollY
    );

    document.body.classList.add("page-exit");

    setTimeout(() => {

        window.location.href = viewButton.href;

    }, 220);

});

/*==========================================
  PART 6 : IMAGE VIEWER
==========================================*/

document.addEventListener("click", (event) => {

    if (!event.target.classList.contains("book-cover")) {
        return;
    }

    const covers = [...document.querySelectorAll(".book-cover")];

    currentBookIndex = covers.indexOf(event.target);

    viewerImage.src = books[currentBookIndex].cover;
    history.pushState({ imageViewerOpen: true }, "");
    imageViewer.classList.add("active");
    
    document.body.style.overflow = "hidden";

});

function closeViewer() {

    if (imageViewer.classList.contains("active")) {
        history.back();
    }

}

window.addEventListener("popstate", () => {

    if (imageViewer.classList.contains("active")) {

        imageViewer.classList.remove("active");

        document.body.style.overflow = "";

    }

});

viewerClose.addEventListener("click", closeViewer);

imageViewer.addEventListener("click", (event) => {

    if (event.target === imageViewer) {

        closeViewer();

    }

});

/*==========================================
  PART 7 : IMAGE SWIPE
==========================================*/

imageViewer.addEventListener("touchstart", (event) => {

    touchStartX = event.changedTouches[0].screenX;

});

imageViewer.addEventListener("touchend", (event) => {

    touchEndX = event.changedTouches[0].screenX;

    handleSwipe();

});

function handleSwipe() {

    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) < 50) {
        return;
    }

    if (difference > 0) {

        currentBookIndex++;

        if (currentBookIndex >= books.length) {
            currentBookIndex = 0;
        }

    } else {

        currentBookIndex--;

        if (currentBookIndex < 0) {
            currentBookIndex = books.length - 1;
        }

    }

    viewerImage.src = books[currentBookIndex].cover;

}

/*==========================================
  PART 8 : BACK RESTORE
==========================================*/

window.addEventListener("pageshow", () => {

    document.body.classList.remove("page-exit");

    const savedScroll = sessionStorage.getItem("scrollPosition");

    if (savedScroll !== null) {

        requestAnimationFrame(() => {

            window.scrollTo(0, parseInt(savedScroll, 10));

        });

    }

});

window.addEventListener("beforeunload", () => {

    document.body.classList.remove("page-exit");

});

/*==========================================
  PART 9 : APP SYNCHRONIZATION
==========================================*/

document.addEventListener("visibilitychange", () => {

    if (document.visibilityState !== "visible") {
        return;
    }

    document.body.classList.remove("page-exit");

});

window.addEventListener("focus", () => {

    document.body.classList.remove("page-exit");

});

window.addEventListener("pageshow", (event) => {

    if (event.persisted) {

        document.body.classList.remove("page-exit");

        const savedScroll = sessionStorage.getItem("scrollPosition");

        if (savedScroll !== null) {

            requestAnimationFrame(() => {

                window.scrollTo(0, Number(savedScroll));

            });

        }

    }

});

/*==========================================
  PART 10 : FINAL STARTUP
==========================================*/

window.addEventListener("load", () => {

    document.body.classList.remove("page-exit");

    if (imageViewer.classList.contains("active")) {

        document.body.style.overflow = "hidden";

    } else {

        document.body.style.overflow = "";

    }

});

window.addEventListener("pageshow", () => {

    document.body.classList.remove("page-exit");

});