document.addEventListener("DOMContentLoaded", function () {

  /* WELCOME NAME - Rule 4: Welcoming speech dengan JavaScript */
  const welcomeSubtitle = document.getElementById("welcome-subtitle");
  const storedName = localStorage.getItem("userName");

  // Jika ada nama tersimpan dan valid (minimal 2 karakter), tampilkan welcoming speech di subtitle
  if (welcomeSubtitle && storedName && storedName.trim().length >= 2) {
    welcomeSubtitle.innerHTML = `Hi, my name is <span id="user-name">${storedName.trim()}</span>. Your happiness is our happiness`;
  } else if (welcomeSubtitle && storedName && storedName.trim().length < 2) {
    // Hapus nama yang tidak valid dari localStorage
    localStorage.removeItem("userName");
  }

  /* MOBILE NAVIGATION */
  const hamburger = document.querySelector(".hamburger");
  const nav = document.querySelector(".nav");

  if (hamburger && nav) {
    hamburger.addEventListener("click", () => nav.classList.toggle("active"));
    nav.querySelectorAll("a").forEach(link =>
      link.addEventListener("click", () => nav.classList.remove("active"))
    );
  }

  /* FORM HANDLING */
  const contactForm = document.getElementById("contactForm");
  const submittedResult = document.getElementById("submittedResult");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const interest = document.getElementById("interest").value;
      const message = document.getElementById("message").value.trim();

      let isValid = true;
      let errors = [];

      if (!name || name.length < 2) { 
        isValid = false; 
        errors.push("Name is required and must be at least 2 characters."); 
      }
      if (!email) { isValid = false; errors.push("Email is required."); }
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        isValid = false; errors.push("Invalid email format.");
      }
      if (!interest) { isValid = false; errors.push("Please select an interest."); }

      if (!isValid) {
        alert(errors.join("\n"));
        return;
      }

      // Store name in localStorage for welcoming speech (Rule 4) - hanya jika nama valid
      if (name && name.length >= 2) {
        localStorage.setItem("userName", name);

        // Update welcoming speech di subtitle (bukan di title)
        const welcomeSubtitle = document.getElementById("welcome-subtitle");
        if (welcomeSubtitle) {
          welcomeSubtitle.innerHTML = `Hi, my name is <span id="user-name">${name}</span>. Your happiness is our happiness`;
        }
      }

      submittedResult.innerHTML = `
        <h4>✓ Form Submitted Successfully!</h4>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Interest:</strong> ${interest}</p>
        <p><strong>Message:</strong> ${message || 'No message provided'}</p>
        <p style="margin-top: 1rem;">Sales akan menghubungi anda 1x24 jam setelah data kami terima.</p>
      `;

      submittedResult.classList.add("show");
      submittedResult.scrollIntoView({ behavior: "smooth" });

      contactForm.reset();

      setTimeout(() => submittedResult.classList.remove("show"), 10000);
    });
  }

  /* SMOOTH SCROLL */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
