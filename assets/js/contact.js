/*=================================
        EMAILJS CONTACT FORM
==================================*/

emailjs.init({
    publicKey: "YOUR_PUBLIC_KEY"
});


const contactForm = document.getElementById("contactForm");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    emailjs.sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        this
    )
    .then(function() {

        alert("Message sent successfully!");

        contactForm.reset();

    })
    .catch(function(error) {

        console.log("EmailJS Error:", error);

        alert("Message could not be sent. Please try again.");

    });

});