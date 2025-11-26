 const signupBtn = document.querySelector(".signup");
    const popup = document.getElementById("signupPopup");
    const closeBtn = document.getElementById("closePopup");

    signupBtn.addEventListener("click", () => {
        popup.style.display = "flex";
    });

    closeBtn.addEventListener("click", () => {
        popup.style.display = "none";
    });

    // Close popup when clicking outside
    window.addEventListener("click", (e) => {
        if (e.target === popup) {
            popup.style.display = "display";
        }
    });