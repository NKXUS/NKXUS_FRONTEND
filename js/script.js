const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const sideMenu = document.getElementById("sideMenu");

if (menuBtn && sideMenu) {
  menuBtn.addEventListener("click", () => {
    sideMenu.classList.add("active");
  });
}

if (closeBtn && sideMenu) {
  closeBtn.addEventListener("click", () => {
    sideMenu.classList.remove("active");
  });
}

document.addEventListener("click", (event) => {
  if (!sideMenu || !menuBtn) {
    return;
  }

  const clickedInsideMenu = sideMenu.contains(event.target);
  const clickedMenuButton = menuBtn.contains(event.target);

  if (!clickedInsideMenu && !clickedMenuButton) {
    sideMenu.classList.remove("active");
  }
});

const readButtons = document.querySelectorAll(".read-toggle");

readButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".expand-card");
    const isOpen = card.classList.toggle("open");

    button.textContent = isOpen ? "− Less" : "+ More";
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".toggle-btn");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const card = button.closest(".about-card");

      card.classList.toggle("active");

      if (card.classList.contains("active")) {
        button.textContent = "- Less";
      } else {
        button.textContent = "+ More";
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", function() {
    // Target your free trial form button and username field
    const submitBtn = document.querySelector(".trial-form .btn");
    const usernameInput = document.querySelector(".trial-form input[type='text']");
    const inputWrapper = usernameInput.parentElement;

    if (submitBtn && usernameInput) {
        submitBtn.addEventListener("click", function(e) {
            // Check if input is completely empty or just spaces
            if (usernameInput.value.trim() === "") {
                e.preventDefault(); // Stop form submission
                
                // Add error styling class to input wrapper container
                inputWrapper.classList.add("input-error-state");
                
                // Check if error message is already visible to avoid duplicates
                let errorMsg = inputWrapper.querySelector(".error-message-text");
                if (!errorMsg) {
                    errorMsg = document.createElement("p");
                    errorMsg.className = "error-message-text";
                    errorMsg.innerText = "Please enter your username";
                    inputWrapper.appendChild(errorMsg);
                }
            } else {
                // If text exists, clear any old error indicators
                inputWrapper.classList.remove("input-error-state");
                const existingMsg = inputWrapper.querySelector(".error-message-text");
                if (existingMsg) existingMsg.remove();
            }
        });

        // Optional: Remove error state immediately when the user starts typing
        usernameInput.addEventListener("input", function() {
            if (usernameInput.value.trim() !== "") {
                inputWrapper.classList.remove("input-error-state");
                const existingMsg = inputWrapper.querySelector(".error-message-text");
                if (existingMsg) existingMsg.remove();
            }
        });
    }
});
/* STAR RATING */

const stars = document.querySelectorAll(".star");
const ratingCount = document.getElementById("ratingCount");

let selectedRating = 0;

stars.forEach((star, index) => {

  star.addEventListener("click", () => {

    selectedRating = index + 1;

    stars.forEach((s, i) => {

      if(i < selectedRating){
        s.textContent = "★";
        s.classList.add("active");
      } else {
        s.textContent = "☆";
        s.classList.remove("active");
      }

    });

    ratingCount.textContent = `${selectedRating}/5`;

  });

});