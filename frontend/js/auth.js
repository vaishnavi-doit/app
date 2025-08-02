function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function register() {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  if (!email || !password) {
    alert("Please enter valid email and password.");
    return;
  }

  const otp = generateOTP();
  localStorage.setItem("pendingEmail", email);
  localStorage.setItem("pendingPassword", password);
  localStorage.setItem("otp", otp);

  // Simulate sending OTP (in real app, send via backend)
  alert(`OTP sent to ${email}: ${otp}`);
  window.location.href = "verify.html";
}

function verifyOTP() {
  const enteredOTP = document.getElementById("otpInput").value;
  const storedOTP = localStorage.getItem("otp");

  if (enteredOTP === storedOTP) {
    const email = localStorage.getItem("pendingEmail");
    const password = localStorage.getItem("pendingPassword");

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    localStorage.removeItem("otp");
    localStorage.removeItem("pendingEmail");
    localStorage.removeItem("pendingPassword");

    alert("OTP verified! You can now log in.");
    window.location.href = "login.html";
  } else {
    alert("Incorrect OTP. Try again.");
  }
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const storedEmail = localStorage.getItem("userEmail");
  const storedPassword = localStorage.getItem("userPassword");

  if (email === storedEmail && password === storedPassword) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials.");
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}