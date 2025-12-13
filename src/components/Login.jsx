import React, { useState } from "react";
import axios from "axios";
import "../login.css";

export default function AuthPage() {
  const [isSignUpMode, setIsSignUpMode] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/auth/signup/",
        { 
          email,
          full_name: fullName,
          password,
          password2
        },
        { withCredentials: true }
      );
      alert(response.data.detail);
      setIsSignUpMode(false); 
    
      setFullName(""); setEmail(""); setPassword(""); setPassword2("");
    } catch (err) {
      console.error(err.response);
      alert(err.response?.data?.password || err.response?.data?.detail || "خطای ثبت‌نام");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/auth/login/",
        { 
          email: loginEmail,
          password: loginPassword
        },
        { withCredentials: true }
      );
      alert(response.data.detail);
      setLoginEmail(""); setLoginPassword("");
    } catch (err) {
      console.error(err.response);
      alert(err.response?.data?.detail || "خطای ورود");
    }
  };

  return (
    <div className={`containers ${isSignUpMode ? "sign-up-mode" : ""}`}>
      <div className="forms-containers">
        <div className="signin-signup">

          <form className="sign-in-form" onSubmit={handleLogin}>
            <h2 className="title">ورود</h2>
            <div className="input-field">
              <i className="fas fa-envelope"></i>
              <input
                type="email"
                placeholder="ایمیل"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-field">
              <i className="fas fa-lock"></i>
              <input
                type="password"
                placeholder="رمز عبور"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
            </div>
            <input type="submit" value="ورود" className="btn solid" />
          </form>

          <form className="sign-up-form" onSubmit={handleSignUp}>
            <h2 className="title">ثبت‌نام</h2>
            <div className="input-field">
              <i className="fas fa-user"></i>
              <input
                type="text"
                placeholder="نام کامل"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
            <div className="input-field">
              <i className="fas fa-envelope"></i>
              <input
                type="email"
                placeholder="ایمیل"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-field">
              <i className="fas fa-lock"></i>
              <input
                type="password"
                placeholder="رمز عبور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="input-field">
              <i className="fas fa-lock"></i>
              <input
                type="password"
                placeholder="تکرار رمز عبور"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                required
              />
            </div>
            <input type="submit" className="btn" value="ثبت‌نام" />
          </form>

        </div>
      </div>

      <div className="panels-containers">
        <div className="panel left-panel">
          <div className="content">
            <h3>کاربر جدید هستید؟</h3>
            <p>برای استفاده از امکانات سایت، همین حالا ثبت‌نام کنید.</p>
            <button className="btn transparent" onClick={() => setIsSignUpMode(true)}>ثبت‌نام</button>
          </div>
        </div>

        <div className="panel right-panel">
          <div className="content">
            <h3>حساب کاربری دارید؟</h3>
            <p>اگر قبلاً ثبت‌نام کرده‌اید، از این بخش وارد شوید.</p>
            <button className="btn transparent" onClick={() => setIsSignUpMode(false)}>ورود</button>
          </div>
        </div>
      </div>
    </div>
  );
}
