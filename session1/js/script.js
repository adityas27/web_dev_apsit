// External JavaScript File

// 1. Select the elements we want to interact with
const themeButton = document.getElementById('changeColorBtn');
const statusText = document.getElementById('statusText');
const container = document.querySelector('.container');

// 2. Define the interaction logic
themeButton.addEventListener('click', function() {
    // Toggle a CSS class on the container
    container.classList.toggle('dark-mode');

    // Change the text content dynamically
    if (container.classList.contains('dark-mode')) {
        statusText.innerText = "Dark Mode Active!";
        statusText.style.color = "#4caf50"; // Green
    } else {
        statusText.innerText = "Light Mode Active!";
        statusText.style.color = "#333";
    }

    // Log the action to the browser console
    console.log("User toggled the theme.");
});