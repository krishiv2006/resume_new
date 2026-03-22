document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = document.getElementById('email').value.trim();
      const pass = document.getElementById('password').value.trim();
      const errorDiv = document.getElementById('loginError');
      const btn = loginForm.querySelector('button');

      // Check for hardcoded admin OR a user who just signed up in this session
      const registeredEmail = sessionStorage.getItem('registeredEmail');
      const registeredPass = sessionStorage.getItem('registeredPass');

      const isAdmin = (email === "admin@apple.com" && pass === "apple123");
      const isRegisteredUser = (registeredEmail && email === registeredEmail && pass === registeredPass);

      if (!isAdmin && !isRegisteredUser) {
        errorDiv.style.display = "block";
        errorDiv.innerText = "The email or password you entered is incorrect.";
        return;
      }
      
      errorDiv.style.display = "none";
      btn.innerText = "Signing in...";
      btn.disabled = true;
      btn.style.opacity = "0.7";
      
      // Simulate session storage
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('userName', 'Admin User');

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value.trim();
      const pass = document.getElementById('password').value.trim();
      const confirmPass = document.getElementById('confirmPassword').value.trim();
      const errorDiv = document.getElementById('signupError');
      const btn = signupForm.querySelector('button');

      if (pass.length < 6) {
        errorDiv.style.display = "block";
        errorDiv.innerText = "Password must be at least 6 characters.";
        return;
      }

      if (pass !== confirmPass) {
        errorDiv.style.display = "block";
        errorDiv.innerText = "Passwords do not match.";
        return;
      }
      
      errorDiv.style.display = "none";
      btn.innerText = "Creating account...";
      btn.disabled = true;
      btn.style.opacity = "0.7";

      // Simulate session storage registration
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('userName', name);
      sessionStorage.setItem('registeredEmail', email);
      sessionStorage.setItem('registeredPass', pass);

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    });
  }

  // Navbar Logic for all pages
  const navAction = document.querySelector('.nav-action');
  if (navAction) {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
      const userName = sessionStorage.getItem('userName') || 'User';
      navAction.innerHTML = `
        <div class="user-menu">
          <span class="user-name">${userName}</span>
          <div class="user-dropdown">
            <a href="dashboard.html">Dashboard</a>
            <a href="settings.html">Settings</a>
            <a href="#" id="logoutBtn">Sign Out</a>
          </div>
        </div>
      `;

      document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('isLoggedIn');
        window.location.href = 'index.html';
      });
    }
  }
});
