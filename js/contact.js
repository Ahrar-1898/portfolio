(function () {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      status.textContent = "Please enter your name, a valid email address, and a message.";
      form.reportValidity();
      return;
    }

    const contact = SITE.contact;
    const formData = new FormData(form);

    if (contact.formEndpoint) {
      status.textContent = "Sending message…";
      try {
        const response = await fetch(contact.formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData
        });
        if (!response.ok) throw new Error(`Contact service returned ${response.status}`);
        form.reset();
        status.textContent = "Message sent. Thank you.";
      } catch (error) {
        console.error("Unable to send contact form:", error);
        status.textContent = "Message could not be sent. Please email me directly.";
      }
      return;
    }

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    status.textContent = "Opening your email app…";
  });
})();
