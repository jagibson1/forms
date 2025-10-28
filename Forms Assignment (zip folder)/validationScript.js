    // JavaScript code for form validation
	// Prevent form from submitting

      // Retrieve the input field value

      const form = document.getElementById("myForm");
      const inputField = document.getElementById("inputField");

      form.addEventListener("submit", function(event) {
        event.preventDefault();

        const inputValue = inputField.value.trim();

      // Regular expression pattern for alphanumeric input
        const alphanumericPattern = /^[a-zA-Z0-9]+$/;

      // Check if the input value matches the pattern
        if (alphanumericPattern.test(inputValue)) {
        
        // Valid input: display confirmation and submit the form

        
          alert("Form submitted successfully!");

          form.reset();
        } else {
          
        // Invalid input: display error message
        alert("Error: Input must be alphanumeric only.");
        }
      });