async function sendmail(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const submitButton = form.querySelector('button[type="submit"]');
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const parms = {
        name: name,
        email: email,
        from_name: name,
        from_email: email,
        phone_number: document.getElementById("contact-phone").value,
        message: document.getElementById("contact-message").value,
    };

    submitButton.disabled = true;
    try {
        await emailjs.send("service_tgn5f4t", "template_eg47xem", parms);
        alert("Message sent successfully!");
        form.reset();
    } catch (error) {
        console.error("EmailJS send failed:", error);
        const details = error && (error.text || error.message)
            ? (error.text || error.message)
            : String(error);
        alert("Message could not be sent: " + details);
    } finally {
        submitButton.disabled = false;
    }
}