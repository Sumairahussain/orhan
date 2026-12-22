function openGallery(imageSrc) {

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("galleryLightboxImage");

    lightboxImage.src = imageSrc;

    lightbox.style.display = "flex";

}


function closeGallery() {

    const lightbox = document.getElementById("galleryLightbox");

    lightbox.style.display = "none";

}