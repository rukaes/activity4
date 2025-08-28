$("#myForm").on("submit", function(event) {
  event.preventDefault();

  let password = $("#password").val(); 
  let confirmPassword = $("#confirm-password").val(); 
  let error = "";

  // Password rules
  if (password.length < 8) {
    error = "Password must be at least 8 characters long.";
  } else if (password.length > 15) {
    error = "Password must be no more than 15 characters long.";
  } else if (!/[A-Z]/.test(password)) {
    error = "Password must contain at least one uppercase letter.";
  } else if (!/[a-z]/.test(password)) {
    error = "Password must contain at least one lowercase letter.";
  } else if (!/[0-9]/.test(password)) {
    error = "Password must contain at least one number.";
  } else if (!/[@$!%*?&]/.test(password)) {
    error = "Password must contain at least one special character (@$!%*?&).";
  } else if (password !== confirmPassword) {
    error = "Passwords do not match.";
  }

  // Show result
  if (error) {
    $("#error").text(error).css("color", "red");
  } else {
    $("#error").text("Registration successful!").css("color", "#AA60C8");
    $("#myForm").trigger("reset"); // Clear the form fields after success
  }
});
