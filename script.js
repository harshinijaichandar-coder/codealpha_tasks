// ================= IMAGE DATA =================

const imageData = [

{src:"images/fantasy1.jpg", category:"fantasy", title:"Fantasy World"},
{src:"images/fantasy2.jpg", category:"fantasy", title:"Magic Realm"},

{src:"images/scientific1.jpg", category:"scientific", title:"Future Tech"},
{src:"images/scientific2.jpg", category:"scientific", title:"Cyber Vision"},

{src:"images/horror1.jpg", category:"horror", title:"Dark Fear"},
{src:"images/horror2.jpg", category:"horror", title:"Nightmare"},

{src:"images/cute1.jpg", category:"cute", title:"Sweet Anime"},
{src:"images/cute2.jpg", category:"cute", title:"Chibi Mood"},

{src:"images/royal1.jpg", category:"royal", title:"Royal Queen"},
{src:"images/royal2.jpg", category:"royal", title:"Golden Palace"},

{src:"images/warrior1.jpg", category:"warrior", title:"Samurai Spirit"},
{src:"images/warrior2.jpg", category:"warrior", title:"Battle Ready"},

{src:"images/historical1.jpg", category:"historical", title:"Ancient Era"},
{src:"images/historical2.jpg", category:"historical", title:"Old Dynasty"},

{src:"images/documentary1.jpg", category:"documentary", title:"Real Stories"},
{src:"images/documentary2.jpg", category:"documentary", title:"Life Moments"},

{src:"images/mystery1.jpg", category:"mystery", title:"Hidden Truth"},
{src:"images/mystery2.jpg", category:"mystery", title:"Secret Case"},

{src:"images/music1.jpg", category:"music", title:"Melody Night"},
{src:"images/music2.jpg", category:"music", title:"Idol Stage"},

{src:"images/western1.jpg", category:"western", title:"Wild West"},
{src:"images/western2.jpg", category:"western", title:"Desert Ride"},

{src:"images/war1.jpg", category:"war", title:"Battlefield"},
{src:"images/war2.jpg", category:"war", title:"Last Stand"},

{src:"images/thriller1.jpg", category:"thriller", title:"Suspense Scene"},
{src:"images/thriller2.jpg", category:"thriller", title:"Tension Rise"}

];

// ================= VARIABLES =================

let currentIndex = 0;
let filteredImages = [];
let slideshowInterval = null;
let slideshowRunning = false;

// ================= PRELOAD =================

function preloadImages() {
    imageData.forEach(img => {
        const image = new Image();
        image.src = img.src;
    });
}

// ================= DISPLAY =================

function displayImages(category) {

    const gallery = document.getElementById("gallery");
    gallery.innerHTML = "";

    filteredImages = category
        ? imageData.filter(img => img.category === category)
        : imageData;

    filteredImages.forEach((img, index) => {

        const card = document.createElement("div");
        card.classList.add("image-card");

        const imageElement = document.createElement("img");
        imageElement.src = img.src;

        const caption = document.createElement("div");
        caption.classList.add("caption");
        caption.innerText = img.title;

        card.appendChild(imageElement);
        card.appendChild(caption);

        card.onclick = () => openLightbox(index);

        gallery.appendChild(card);
    });
}

// ================= FILTER =================

function filterImages(event, category) {

    document.querySelectorAll(".filters button")
        .forEach(btn => btn.classList.remove("active"));

    event.target.classList.add("active");

    displayImages(category);
}

// ================= LIGHTBOX =================

function openLightbox(index) {
    currentIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    updateLightboxImage();
    startSlideshow();
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
    stopSlideshow();
}

function updateLightboxImage() {
    const img = document.getElementById("lightbox-img");
    img.style.opacity = 0;

    setTimeout(() => {
        img.src = filteredImages[currentIndex].src;
        img.style.opacity = 1;
    }, 200);
}

function changeImage(direction) {

    currentIndex += direction;

    if (currentIndex < 0)
        currentIndex = filteredImages.length - 1;

    if (currentIndex >= filteredImages.length)
        currentIndex = 0;

    updateLightboxImage();
}

// ================= AUTO SLIDESHOW =================

function startSlideshow() {
    if(slideshowRunning) return;

    slideshowRunning = true;

    slideshowInterval = setInterval(() => {
        changeImage(1);
    }, 3000);
}

function stopSlideshow() {
    slideshowRunning = false;
    clearInterval(slideshowInterval);
}

// Pause slideshow on hover
document.addEventListener("mouseover", function(e){
    if(e.target.id === "lightbox-img") stopSlideshow();
});

document.addEventListener("mouseout", function(e){
    if(e.target.id === "lightbox-img") startSlideshow();
});

// ================= KEYBOARD =================

document.addEventListener("keydown", function(e){

    if(document.getElementById("lightbox").style.display === "flex"){

        if(e.key === "ArrowRight") changeImage(1);
        if(e.key === "ArrowLeft") changeImage(-1);
        if(e.key === "Escape") closeLightbox();
    }
});

// ================= DARK / LIGHT =================

function toggleTheme() {

    document.body.classList.toggle("light");

    const toggleBtn = document.querySelector(".theme-toggle");

    if(document.body.classList.contains("light")) {
        toggleBtn.innerText = "🌙";
        localStorage.setItem("theme","light");
    } else {
        toggleBtn.innerText = "☀";
        localStorage.setItem("theme","dark");
    }
}

function loadTheme() {

    const savedTheme = localStorage.getItem("theme");

    if(savedTheme === "light") {
        document.body.classList.add("light");
        document.querySelector(".theme-toggle").innerText = "🌙";
    } else {
        document.querySelector(".theme-toggle").innerText = "☀";
    }
}

// ================= INIT =================

window.onload = function() {

    preloadImages();
    loadTheme();
    displayImages();
};