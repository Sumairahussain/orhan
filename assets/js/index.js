const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = +counter.getAttribute("data-target");

            let count = 0;

            const speed = target / 100;

            const updateCounter = () => {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = target + "+";

                }

            };

            updateCounter();

            observer.unobserve(counter);

        }

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    observer.observe(counter);

});

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");

galleryImages.forEach((img) => {

    img.addEventListener("click", function () {

        lightbox.style.display = "flex";
        lightboxImg.src = this.src;

    });

});

closeBtn.addEventListener("click", function () {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", function (e) {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

});

// const contactForm = document.getElementById("contactForm");

// contactForm.addEventListener("submit", function(e){

//     e.preventDefault();

//     alert("Contact form is ready.\n\nEmails will be connected later.");

//     contactForm.reset();

// });



/*=========================
    BACK TO TOP BUTTON
=========================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){

        backToTop.style.display = "flex";

    }else{

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/*=========================
 BACK TO TOP BUTTON END
=========================*/

/*=====================================
        PREMIUM PRELOADER V2
=====================================*/

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    // Loading Bar Animation Complete Hone Do
    setTimeout(() => {

        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
        preloader.style.pointerEvents = "none";

        // Completely Remove
        setTimeout(() => {

            preloader.remove();

        },1000);

    },1000);

});
/*=====================================
        PREMIUM PRELOADER V2 END
=====================================*/