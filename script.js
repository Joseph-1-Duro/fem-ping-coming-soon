const subscribeForm = document.getElementById("subscribe-form");
const errorMessage = document.getElementById("error-message");
const emailInput = document.getElementById("email-input");
const snackBar = document.getElementById("snackbar");

errorMessage.setAttribute("hidden", true)

subscribeForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailInput.value)) {
        errorMessage.removeAttribute("hidden")
        return
    }

    snackBar.classList.add("active")

    subscribeForm.reset()
    errorMessage.setAttribute("hidden", true)

    setTimeout(() => {
        snackBar.classList.remove("active")
    }, 3000)

    // show success with a snackbar notification
})


// show a success notification
// with a snack bar