import "./auth.js";
import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  setPersistence,
  browserLocalPersistence,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

setPersistence(auth, browserLocalPersistence);

const logoutBtn = document.getElementById("logout-btn");

/* CREATE MODAL ONLY WHEN NEEDED */
function createAuthModal() {
  const modal = document.createElement("div");
  modal.id = "auth-modal";
  modal.className = "auth-modal";
  modal.innerHTML = `
    <div class="auth-box">
      <h2>Login to Continue</h2>
      <input id="auth-email" type="email" placeholder="Email" />
      <input id="auth-password" type="password" placeholder="Password" />
      <button id="login-btn">Login</button>
      <button id="signup-btn" class="secondary">Sign Up</button>
      <p id="auth-error"></p>
    </div>
  `;
  document.body.appendChild(modal);

  const email = modal.querySelector("#auth-email");
  const password = modal.querySelector("#auth-password");
  const error = modal.querySelector("#auth-error");

  modal.querySelector("#login-btn").onclick = async () => {
    try {
      await signInWithEmailAndPassword(auth, email.value, password.value);
    } catch (e) {
      error.textContent = e.message;
    }
  };

  modal.querySelector("#signup-btn").onclick = async () => {
    try {
      const cred = await createUserWithEmailAndPassword(
        auth,
        email.value,
        password.value
      );
      await sendEmailVerification(cred.user);
      alert("Verification email sent. Please verify before continuing.");
    } catch (e) {
      error.textContent = e.message;
    }
  };
}

/* LOGOUT */
logoutBtn.onclick = async () => {
  await signOut(auth);
  location.reload();
};

/* AUTH STATE — SINGLE SOURCE OF TRUTH */
onAuthStateChanged(auth, (user) => {
  if (!user) {
    createAuthModal();
    logoutBtn.style.display = "none";
    return;
  }

  if (!user.emailVerified) {
  if (!localStorage.getItem("verifyWarned")) {
    alert("Please verify your email. Check your inbox.");
    localStorage.setItem("verifyWarned", "true");
  }
  return;
}
