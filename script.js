document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission

    emailjs.sendForm('service_6s6qx5k', 'template_uiyxvaj', this)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            alert("Message sent successfully!");
        }, function(error) {
            console.log('FAILED...', error);
            alert("Oops! Something went wrong.");
        });

    this.reset(); // Clear the form fields after submission
});
