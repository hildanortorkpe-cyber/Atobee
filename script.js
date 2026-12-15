// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


// SECOND VIDEO UPLOAD

const videoUpload = document.getElementById("videoUpload");
const workVideo = document.getElementById("WorkVideo");

let currentVideoURL = null;

videoUpload.addEventListener("change", event => {

    const file = event.target.files[0];

    if (!file) return;

    if (currentVideoURL) {
        URL.revokeObjectURL(currentVideoURL);
    }

    currentVideoURL = URL.createObjectURL(file);

    workVideo.src = currentVideoURL;
    workVideo.load();

});


// WHATSAPP SERVICE ENQUIRY FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    // Replace this with the company's confirmed WhatsApp number.
    const companyWhatsApp = "233546515782";

    const whatsappMessage = `
Hello Atobee Mining Consult.

I would like to make a service enquiry.

Name: ${name}
Phone: ${phone}
Email: ${email}
Service of Interest: ${service}

Message:
${message}
    `;

    const whatsappURL =
        "https://wa.me/" +
        companyWhatsApp +
        "?text=" +
        encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");

});
const emailButton = document.getElementById("emailButton");

emailButton.addEventListener("click", function () {

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value;

    const companyEmail = "atobee18@gmail.com";

    const subject = "New Mining Consultancy Enquiry";

    const body = `
Hello Atobee Mining Consult,

Name: ${name}
Phone: ${phone}
Email: ${email}
Service: ${service}

Message:
${message}
`;

    window.location.href =
        `mailto:${companyEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});