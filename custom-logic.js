document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Improved Password Toggle Logic
    const passwordInput = document.querySelector('input[type="password"]');
    
    // This finds a button that contains the text "Show" or "Hide"
    const allButtons = document.querySelectorAll('button');
    let showButton = Array.from(allButtons).find(btn => 
        btn.textContent.includes('Show') || btn.textContent.includes('Hide')
    );

    if (showButton && passwordInput) {
        showButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation(); // Stops original scripts from interfering
            
            if (passwordInput.type === "password") {
                passwordInput.type = "text";
                showButton.textContent = "Hide";
            } else {
                passwordInput.type = "password";
                showButton.textContent = "Show";
            }
        });
    }

    // 2. Login Redirect Logic (Keeping your working code)
    const loginButton = document.querySelector('button[type="submit"]') || document.getElementById('signin-button');
    if (loginButton) {
        loginButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = "http://poptest.ct.ws";
        });
    }
});