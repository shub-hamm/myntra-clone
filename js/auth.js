
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("confirmError").textContent = "";

    let valid = true;
    if (name === "") {
      document.getElementById("nameError").textContent = "Please enter your name";
      valid = false;
    }
    if (email === "") {
      document.getElementById("emailError").textContent = "Please enter your email";
      valid = false;
    }
    if (password.length < 6) {
      document.getElementById("passwordError").textContent = "Password must have at least 6 characters";
      valid = false;
    }
    if (password !== confirmPassword) {
      document.getElementById("confirmError").textContent = "Passwords do not match";
      valid = false;
    }
    if (!valid) return;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      document.getElementById("emailError").textContent = "Email is already registered";
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account Created Successfully");
    window.location.href = "login.html";
  });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    document.getElementById("login").textContent = "";
    document.getElementById("loginPasswordError").textContent = "";

    if (email === "") {
      document.getElementById("login").textContent = "Please enter your email";
      return;
    }

    if (password === "") {
      document.getElementById("loginPasswordError").textContent = "Please enter your password";
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      document.getElementById("loginPasswordError").textContent = "Invalid email or password";
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));
    alert("Login Successful");
    window.location.href="/index.html"
  });
}