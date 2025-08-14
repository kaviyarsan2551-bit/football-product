<script>
  function validateForm() {
    let isValid = true;

    // Get fields
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const player = document.getElementById("player");
    const message = document.getElementById("message");

    // Clear old errors
    document.querySelectorAll(".error").forEach(err => err.style.display = "none");

    // Name validation
    if (name.value.trim() === "") {
      document.getElementById("nameError").textContent = "Name is required.";
      document.getElementById("nameError").style.display = "block";
      isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      document.getElementById("emailError").textContent = "Enter a valid email.";
      document.getElementById("emailError").style.display = "block";
      isValid = false;
    }

    // Phone validation
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone.value.trim())) {
      document.getElementById("phoneError").textContent = "Enter a valid 10-digit phone number.";
      document.getElementById("phoneError").style.display = "block";
      isValid = false;
    }

    // Favorite player validation
    if (player.value.trim() === "") {
      document.getElementById("playerError").textContent = "Favorite player is required.";
      document.getElementById("playerError").style.display = "block";
      isValid = false;
    }

    // Message validation
    if (message.value.trim().length < 10) {
      document.getElementById("messageError").textContent = "Message must be at least 10 characters.";
      document.getElementById("messageError").style.display = "block";
      isValid = false;
    }

    return isValid;
  }
</script>
