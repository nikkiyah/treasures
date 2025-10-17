$(document).ready(function() {

    // ========== Password Toggle Logic ==========

    // Toggle password visibility
    $('.toggle-password').on('click', function() {
        const $toggleBtn = $(this);
        const targetId = $toggleBtn.data('target');
        const $passwordField = $('#' + targetId);

        if ($passwordField.attr('type') === 'password') {
            $passwordField.attr('type', 'text');
            $toggleBtn.html('👁️');
        } else {
            $passwordField.attr('type', 'password');
            $toggleBtn.html('👁️‍🗨️');
        }
    });

    // ========== Contact Modal Logic ==========

    // Contact form validation and submission
    $('#contactSubmitBtn').on('click', function() {
        let isValid = true;
        const $form = $('#contactForm');

        // Validate required fields
        $form.find('[required]').each(function() {
            const $field = $(this);
            const value = $field.val().trim();

            if (!value) {
                $field.addClass('is-invalid');
                isValid = false;
            } else {
                // Additional email validation
                if ($field.attr('type') === 'email') {
                    const emailPattern = /^[a-zA-Z0-9.]+@[a-zA-Z0-9.]+\.[a-zA-Z]+$/;
                    if (!emailPattern.test(value)) {
                        $field.addClass('is-invalid');
                        $field.siblings('.invalid-feedback').text('Email should contain only letters, numbers, and dots.');
                        isValid = false;
                    } else {
                        $field.removeClass('is-invalid');
                    }
                }
                // Phone number validation
                else if ($field.attr('type') === 'tel' || $field.attr('id').toLowerCase().includes('phone')) {
                    if (!/^\d{11}$/.test(value)) {
                        $field.addClass('is-invalid');
                        $field.siblings('.invalid-feedback').text('Phone number must be exactly 11 digits.');
                        isValid = false;
                    } else {
                        $field.removeClass('is-invalid');
                    }
                }
                // Name validation
                else if ($field.attr('id').toLowerCase().includes('name')) {
                    if (!/^[a-zA-Z\s]+$/.test(value)) {
                        $field.addClass('is-invalid');
                        $field.siblings('.invalid-feedback').text('Name should contain only letters.');
                        isValid = false;
                    } else {
                        $field.removeClass('is-invalid');
                    }
                }
                else {
                    $field.removeClass('is-invalid');
                }
            }
        });

        // Show success message if valid
        if (isValid) {
            $('#contactSuccessMessage').fadeIn();
        }
    });

    // Remove validation error on input
    $('#contactForm').find('[required]').on('input', function() {
        const $field = $(this);
        if ($field.val().trim()) {
            $field.removeClass('is-invalid');
        }
    });

    // Reset contact form on modal close
    $('#contactUsModal').on('hidden.bs.modal', function() {
        $('#contactForm')[0].reset();
        $('#contactForm').find('.is-invalid').removeClass('is-invalid');
        $('#contactSuccessMessage').hide();
    });


    // ========== Login Modal Logic ==========

    // Login form validation and submission
    $('#loginBtn').on('click', function() {
        let isValid = true;
        const $form = $('#loginForm');

        // Validate Gmail
        const $gmail = $('#loginGmail');
        const gmailValue = $gmail.val().trim();
        const gmailPattern = /^[a-zA-Z0-9.]+@gmail\.com$/;

        if (!gmailValue) {
            $gmail.addClass('is-invalid');
            $gmail.siblings('.invalid-feedback').text('Gmail is required.');
            isValid = false;
        } else if (!gmailPattern.test(gmailValue)) {
            $gmail.addClass('is-invalid');
            $gmail.siblings('.invalid-feedback').text('Please enter a valid Gmail address (letters, numbers, and dots only).');
            isValid = false;
        } else {
            $gmail.removeClass('is-invalid');
        }

        // Validate Password
        const $password = $('#loginPassword');
        if (!$password.val().trim()) {
            $password.addClass('is-invalid');
            isValid = false;
        } else {
            $password.removeClass('is-invalid');
        }

        // Show success message if valid
        if (isValid) {
            $('#loginSuccessMessage').fadeIn();
        }
    });

    // Remove validation error on input
    $('#loginForm').find('[required]').on('input', function() {
        const $field = $(this);
        if ($field.val().trim()) {
            $field.removeClass('is-invalid');
        }
    });

    // "No account yet?" link - opens signup modal
    $('#noAccountLink').on('click', function(e) {
        e.preventDefault();
        $('#accountModal').modal('hide');
        $('#signupModal').modal('show');
    });

    // Reset login form on modal close
    $('#accountModal').on('hidden.bs.modal', function() {
        $('#loginForm')[0].reset();
        $('#loginForm').find('.is-invalid').removeClass('is-invalid');
        $('#loginSuccessMessage').hide();
    });


    // ========== Sign Up Modal Logic ==========

    // Sign up form validation and submission
    $('#createAccountBtn').on('click', function() {
        let isValid = true;
        const $form = $('#signupForm');

        // Validate all required fields
        $form.find('[required]').each(function() {
            const $field = $(this);
            const value = $field.val().trim();

            if (!value) {
                $field.addClass('is-invalid');
                isValid = false;
            } else {
                $field.removeClass('is-invalid');
            }
        });

        // Validate Gmail specifically
        const $gmail = $('#signupGmail');
        const gmailValue = $gmail.val().trim();
        const gmailPattern = /^[a-zA-Z0-9.]+@gmail\.com$/;

        if (gmailValue && !gmailPattern.test(gmailValue)) {
            $gmail.addClass('is-invalid');
            $gmail.siblings('.invalid-feedback').text('Please enter a valid Gmail address (letters, numbers, and dots only).');
            isValid = false;
        } else if (gmailValue) {
            $gmail.removeClass('is-invalid');
            $gmail.siblings('.invalid-feedback').text('Gmail is required.');
        }

        // Validate phone number if present
        const $phone = $form.find('input[type="tel"], input[id*="Phone"], input[id*="phone"]');
        if ($phone.length && $phone.val().trim()) {
            if (!/^\d{11}$/.test($phone.val().trim())) {
                $phone.addClass('is-invalid');
                $phone.siblings('.invalid-feedback').text('Phone number must be exactly 11 digits.');
                isValid = false;
            } else {
                $phone.removeClass('is-invalid');
            }
        }

        // Validate names if present
        $form.find('input[id*="Name"], input[id*="name"]').each(function() {
            const $nameField = $(this);
            const nameValue = $nameField.val().trim();
            if (nameValue && !/^[a-zA-Z\s]+$/.test(nameValue)) {
                $nameField.addClass('is-invalid');
                $nameField.siblings('.invalid-feedback').text('Name should contain only letters.');
                isValid = false;
            }
        });

        // Validate password match
        const $password = $('#signupPassword');
        const $retypePassword = $('#signupRetypePassword');

        if ($password.val() !== $retypePassword.val()) {
            $retypePassword.addClass('is-invalid');
            $retypePassword.siblings('.invalid-feedback').text("Passwords don't match.");
            isValid = false;
        } else if ($retypePassword.val().trim()) {
            $retypePassword.removeClass('is-invalid');
        }

        // Show success message if valid
        if (isValid) {
            $('#signupSuccessMessage').fadeIn();
        }
    });

    // Remove validation error on input
    $('#signupForm').find('[required]').on('input change', function() {
        const $field = $(this);
        if ($field.val().trim() || $field.is('select')) {
            $field.removeClass('is-invalid');
        }
    });

    // Check password match on retype
    $('#signupRetypePassword').on('input', function() {
        const $password = $('#signupPassword');
        const $retypePassword = $(this);

        if ($password.val() === $retypePassword.val() && $retypePassword.val().trim()) {
            $retypePassword.removeClass('is-invalid');
        }
    });

    // Reset signup form on modal close
    $('#signupModal').on('hidden.bs.modal', function() {
        $('#signupForm')[0].reset();
        $('#signupForm').find('.is-invalid').removeClass('is-invalid');
        $('#signupSuccessMessage').hide();
    });

});