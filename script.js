const openButton = document.getElementById("openLetter");
const letter = document.getElementById("letter");

openButton.addEventListener("click", function () {

    letter.hidden = false;

    openButton.textContent = "Your letter is open♡";

    openButton.disabled = true;

});