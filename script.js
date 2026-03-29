// Get all form buttons and containers
const formButtons = document.querySelectorAll('.form-btn');
const formContainers = document.querySelectorAll('.form-container');

// Add event listeners to all buttons
formButtons.forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();

        // Get the data-form attribute value
        const targetFormId = this.getAttribute('data-form');

        // Remove active class from all buttons
        formButtons.forEach(btn => btn.classList.remove('active'));

        // Remove active class from all containers
        formContainers.forEach(container => container.classList.remove('active'));

        // Add active class to clicked button
        this.classList.add('active');

        // Add active class to corresponding container
        const targetContainer = document.getElementById(targetFormId);
        if (targetContainer) {
            targetContainer.classList.add('active');
        }
    });
});

// Handle form submissions
const forms = document.querySelectorAll('.form');
forms.forEach(form => {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('تم حفظ البيانات بنجاح!');
        // You can send the data to a server here
    });
});
