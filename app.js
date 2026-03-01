document.addEventListener('DOMContentLoaded', function() {
    let buttn = document.querySelector('#submit-btn');
    let buttons = document.querySelectorAll('.btn button');
    let selectedRating = null;

    // Track which rating button was clicked
    buttons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            buttons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            // Add active class to clicked button
            button.classList.add('active');
            // Store the selected rating
            selectedRating = button.textContent.trim();
            console.log('Selected rating:', selectedRating);
        });
    });

    // When submit is clicked, save the rating and navigate
    buttn.addEventListener('click', function() {
        if(selectedRating) {
            localStorage.setItem('selectedRating', selectedRating);
            console.log('Saved to localStorage:', selectedRating);
            window.location.href = "submit.html";
        } else {
            alert('Please select a rating first!');
        }
    });
});


