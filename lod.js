/*==========================================
  PREMIUM PAGE LOADER
  PART 1 : BASE SETUP
==========================================*/

const pageLoader = document.getElementById("page-loader");

const pageContent = document.getElementById("page-content");

const loaderFill = document.querySelector(".loader-fill");

const loaderPercent = document.querySelector(".loader-percent");

const loaderText = document.querySelector(".loader-text");

const loaderDuration = 2800;

let currentProgress = 0;

let loaderFinished = false;

const loadingMessages = [
    "Loading...",
    "Preparing...",
    "Optimizing...",
    "Almost Ready..."
];

function updateLoader(progress) {
    
    currentProgress = progress;
    
    loaderFill.style.width = progress + "%";
    
    loaderPercent.textContent = progress + "%";
    
    if (progress < 30) {
        
        loaderText.textContent = loadingMessages[0];
        
    } else if (progress < 60) {
        
        loaderText.textContent = loadingMessages[1];
        
    } else if (progress < 90) {
        
        loaderText.textContent = loadingMessages[2];
        
    } else {
        
        loaderText.textContent = loadingMessages[3];
        
    }
    
}

/*==========================================
  PART 2 : PROGRESS ANIMATION
==========================================*/

function startLoader() {
    
    const startTime = performance.now();
    
    function animate(currentTime) {
        
        const elapsed = currentTime - startTime;
        
        const progress = Math.min(
            
            Math.floor((elapsed / loaderDuration) * 100),
            
            100
            
        );
        
        if (progress !== currentProgress) {
            
            updateLoader(progress);
            
        }
        
        if (progress < 100) {
            
            requestAnimationFrame(animate);
            
        } else {
            
            loaderFinished = true;
            
            finishLoader();
            
        }
        
    }
    
    requestAnimationFrame(animate);
    
}

function finishLoader() {
    
    loaderText.textContent = "Welcome";
    
    setTimeout(() => {
        
        pageLoader.classList.add("loader-hidden");
        
        pageContent.classList.add("page-visible");
        
    }, 250);
    
}

/*==========================================
  PART 3 : SMART INITIALIZATION
==========================================*/

window.addEventListener("pageshow", (event) => {

    const loaderVisited = sessionStorage.getItem("loaderVisited");

    if (event.persisted || loaderVisited === "true") {

        pageLoader.remove();

        pageContent.classList.add("page-visible");

        document.body.style.overflow = "";

        return;

    }

    sessionStorage.setItem("loaderVisited", "true");

    document.body.style.overflow = "hidden";

    startLoader();

});

/*==========================================
  PART 4 : LOADER CLEANUP
==========================================*/

pageLoader.addEventListener("transitionend", () => {

    if (!loaderFinished) {
        return;
    }

    if (pageLoader.parentNode) {
        pageLoader.remove();
    }

    document.body.style.overflow = "";

});

document.addEventListener("visibilitychange", () => {

    if (document.visibilityState === "hidden") {
        return;
    }

    if (!loaderFinished) {
        updateLoader(currentProgress);
    }

});

/*==========================================
  PART 5 : BROWSER EVENTS
==========================================*/

window.addEventListener("pageshow", () => {

    if (loaderFinished) {
        return;
    }

    updateLoader(currentProgress);

});

window.addEventListener("resize", () => {

    if (loaderFinished) {
        return;
    }

    updateLoader(currentProgress);

});

window.addEventListener("orientationchange", () => {

    if (loaderFinished) {
        return;
    }

    updateLoader(currentProgress);

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && !loaderFinished) {
        event.preventDefault();
    }

});

/*==========================================
  PART 6 : FINAL INITIALIZATION
==========================================*/

(function () {

    updateLoader(0);

})();

window.addEventListener("load", () => {

    if (!loaderFinished) {
        return;
    }

    document.body.style.overflow = "";

});
