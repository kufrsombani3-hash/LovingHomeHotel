let zoomLevel = 100;

function zoomIn() {
    zoomLevel += 10;
    document.body.style.zoom = zoomLevel + "%";
}

function zoomOut() {
    zoomLevel -= 10;
    document.body.style.zoom = zoomLevel + "%";
}

function resetZoom() {
    zoomLevel = 100;
    document.body.style.zoom = "100%";
}




let slideIndex = 0;
showSlides();

function showSlides() {
    let slides = document.getElementsByClassName("slide")
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";

    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1}
    slides[slideIndex - 1 ].style.display = "block";
    setTimeout(showSlides,5000); // تغيير الصورة كل 5
}




