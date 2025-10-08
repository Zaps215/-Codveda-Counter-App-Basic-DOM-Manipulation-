// 1. Initialize the count variable
let count = 0; 

// 2. Get reference to the display element
const countDisplay = document.getElementById('countDisplay');

// 3. Get references to all buttons
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');
const incrementBtn = document.getElementById('incrementBtn');

// Function to update the DOM with the new count value
function updateDisplay() {
    // Use JavaScript to dynamically update the DOM
    countDisplay.textContent = count;
}

// 4. Implement event listeners for button clicks

// Decrement Logic
decrementBtn.addEventListener('click', () => {
    // Check if the count is greater than 0 before decrementing
    // Ensures the counter doesn't go below zero
    if (count > 0) {
        count--;
        updateDisplay();
    }
});

// Increment Logic
incrementBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
});

// Reset Logic
resetBtn.addEventListener('click', () => {
    count = 0;
    updateDisplay();
});

// Initial call to display the starting count (0)
updateDisplay();