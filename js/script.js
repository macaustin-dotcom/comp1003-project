const contactForm = document.querySelector("#contact-form");

if (contactForm){
       contactForm.addEventListener("submit", function(event){

              event.preventDefault();
              const feedback = document.querySelector("#form-feedback");
              feedback.textContent = "Thank you. Your message has been received.";
              contactForm.reset();
       });
}