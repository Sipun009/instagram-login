import React from "react";
import microsoftStore from "./assets/microsoft.png.png";


function App() {
  return (
    <div className="container">
      <div className="login-box">
        <h1 className="logo">Instagram</h1>

        <input
          type="text"
          placeholder="Phone number, username, or email"
          className="input"
        />

        <input
          type="password"
          placeholder="Password"
          className="input"
        />

        <button className="login-btn">Log In</button>

        {/* OR Divider */}
        <div className="or-divider">
          <div className="line"></div>
          <span>OR</span>
          <div className="line"></div>
        </div>

        {/* Facebook Login */}
        <div className="facebook-login">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
            alt="Facebook"
          />
          <span>Log in with Facebook</span>
        </div>

        {/* Forgot Password */}
        <p className="forgot-password">Forgotten your password?</p>
      </div>

      {/* Signup Box */}
      <div className="signup-box">
        <p>
          Don’t have an account? <span>Sign up</span>
        </p>
      </div>

      {/* App Download */}
      <div className="app-download">
        <p>Get the app.</p>
        <div className="store-logos">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Google Play"
          />
          <img
            src={microsoftStore}
            alt="Microsoft Store"
          />
        </div>
      </div>
    </div>
  );
}

export default App;