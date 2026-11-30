import { useState } from "react";
import {
  GraduationCap,
  BookOpen,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  LogIn,
} from "lucide-react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError("Please enter username and password.");
      return;
    }

    try {
      setLoading(true);

      await onLogin({
        username: username.trim(),
        password,
        rememberMe,
      });
    } catch (err) {
      setError(err.message || "Invalid username or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .login-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          color: #082b63;
          font-family: Arial, Helvetica, sans-serif;
          background:
            linear-gradient(
              180deg,
              rgba(0, 35, 91, 0.08),
              rgba(0, 35, 91, 0.15)
            ),
            url("/college-logo.png") center center / cover no-repeat;
          position: relative;
          overflow: hidden;
        }

        .college-header {
          min-height: 165px;
          padding: 18px 3.5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          background: linear-gradient(
            110deg,
            rgba(255, 255, 255, 0.98),
            rgba(220, 237, 255, 0.94)
          );
          border-bottom: 5px solid #1675dc;
          border-radius: 0 0 48% 3%;
          position: relative;
          z-index: 2;
        }

        .college-brand {
          display: flex;
          align-items: center;
          gap: 28px;
        }

        .college-logo {
          width: 145px;
          height: 130px;
          object-fit: contain;
        }

        .header-divider {
          width: 3px;
          height: 112px;
          background: #092b65;
        }

        .college-title h1 {
          font-size: clamp(22px, 2.6vw, 42px);
          font-weight: 800;
          margin: 0 0 8px;
          color: #092b65;
        }

        .college-title p {
          font-family: Georgia, serif;
          font-size: clamp(17px, 1.8vw, 27px);
          font-weight: bold;
          margin: 0;
          color: #092b65;
        }

        .college-motto {
          font-family: Georgia, serif;
          font-size: clamp(16px, 1.8vw, 27px);
          font-style: italic;
          font-weight: bold;
          color: #063a8c;
          text-align: center;
          white-space: nowrap;
        }

        .college-motto span {
          display: block;
          width: 80%;
          height: 3px;
          margin: 12px auto 0;
          background: #0753b5;
          border-radius: 50%;
          transform: rotate(-4deg);
        }

        .login-main {
          flex: 1;
          min-height: 0;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: 35px 3.5%;
          position: relative;
        }

        .welcome-section {
          position: absolute;
          left: 2.5%;
          bottom: 22px;
          color: white;
          z-index: 1;
          text-shadow: 0 3px 8px rgba(0, 0, 0, 0.45);
        }

        .welcome-text {
          font-family: Georgia, serif;
          font-style: italic;
          font-size: clamp(24px, 2.3vw, 36px);
          margin: 0 0 4px;
        }

        .welcome-section h2 {
          font-family: Georgia, serif;
          font-size: clamp(38px, 3.4vw, 56px);
          font-weight: bold;
          margin: 0;
        }

        .welcome-line {
          width: 90px;
          height: 2px;
          background: white;
          margin-left: 330px;
          margin-top: -8px;
        }

        .welcome-subtitle {
          font-size: clamp(16px, 1.5vw, 23px);
          font-weight: 600;
          margin-top: 12px;
        }

        .login-card {
          width: min(100%, 555px);
          padding: 28px 40px;
          background: rgba(255, 255, 255, 0.91);
          border: 2px solid rgba(255, 255, 255, 0.9);
          border-radius: 25px;
          box-shadow: 0 15px 45px rgba(0, 29, 83, 0.28);
          backdrop-filter: blur(12px);
          position: relative;
          z-index: 2;
        }

        .login-icon {
          height: 105px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #06458d;
          position: relative;
        }

        .login-icon svg:first-child {
          margin-bottom: -31px;
          fill: #06458d;
          stroke: #06458d;
        }

        .login-icon svg:last-child {
          margin-top: 8px;
          fill: white;
        }

        .login-title {
          text-align: center;
          font-size: clamp(34px, 3vw, 49px);
          font-weight: 800;
          color: #092b65;
          margin: 0 0 12px;
        }

        .login-subtitle {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 28px;
        }

        .login-subtitle span {
          flex: 1;
          height: 2px;
          background: #428be8;
        }

        .login-subtitle h3 {
          font-family: Georgia, serif;
          font-style: italic;
          font-size: clamp(19px, 1.8vw, 27px);
          color: #0645a0;
          margin: 0;
          white-space: nowrap;
        }

        .login-input-group {
          height: 66px;
          display: flex;
          align-items: center;
          margin-bottom: 19px;
          border: 1.5px solid #c4d2e7;
          border-radius: 13px;
          background: rgba(255, 255, 255, 0.58);
          overflow: hidden;
          transition: 0.2s ease;
        }

        .login-input-group:focus-within {
          border-color: #176bd0;
          box-shadow: 0 0 0 3px rgba(23, 107, 208, 0.12);
        }

        .input-icon {
          width: 68px;
          height: 100%;
          display: grid;
          place-items: center;
          color: #405a7d;
          background: rgba(220, 232, 249, 0.45);
          border-right: 1px solid #d5dfed;
          flex-shrink: 0;
        }

        .login-input-group input {
          min-width: 0;
          flex: 1;
          height: 100%;
          padding: 0 17px;
          border: none;
          outline: none;
          background: transparent;
          color: #102c58;
          font-size: 19px;
        }

        .login-input-group input::placeholder {
          color: #687994;
        }

        .password-toggle {
          border: none;
          background: transparent;
          color: #405a7d;
          padding: 12px;
          cursor: pointer;
        }

        .login-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin: 17px 0 23px;
        }

        .remember-label {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #102c58;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
        }

        .remember-label input {
          width: 25px;
          height: 25px;
          accent-color: #0754b5;
          cursor: pointer;
        }

        .forgot-password {
          border: none;
          background: transparent;
          color: #0754c5;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
        }

        .forgot-password:hover {
          text-decoration: underline;
        }

        .login-error {
          color: #bd2020;
          font-size: 14px;
          margin: -8px 0 15px;
          font-weight: 600;
        }

        .login-button {
          width: 100%;
          min-height: 67px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          border: none;
          border-radius: 13px;
          background: linear-gradient(110deg, #0755b9, #00368e);
          color: white;
          font-size: 25px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 0 7px 15px rgba(0, 55, 145, 0.2);
          transition: 0.2s ease;
        }

        .login-button:hover {
          background: linear-gradient(110deg, #0868d7, #0646a8);
          transform: translateY(-2px);
        }

        .login-button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }

        .login-card-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          margin-top: 27px;
        }

        .login-card-footer span {
          width: 30px;
          height: 1px;
          background: #9eb5d6;
        }

        .login-card-footer p {
          margin: 0;
          color: #092b65;
          font-family: Georgia, serif;
          font-weight: bold;
          font-size: 16px;
          text-align: center;
        }

        .login-footer {
          min-height: 58px;
          padding: 12px 2.5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          color: white;
          background: rgba(0, 29, 75, 0.96);
          position: relative;
          z-index: 3;
        }

        .login-footer p {
          margin: 0;
          font-size: 15px;
        }

        .login-footer div {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 15px;
          font-weight: 600;
          white-space: nowrap;
        }

        @media (max-width: 900px) {
          .college-header {
            min-height: 125px;
          }

          .college-logo {
            width: 95px;
            height: 95px;
          }

          .college-brand {
            gap: 15px;
          }

          .header-divider {
            height: 85px;
          }

          .college-motto {
            display: none;
          }

          .login-main {
            justify-content: center;
            padding: 35px 18px 190px;
          }

          .login-card {
            max-width: 520px;
          }

          .welcome-section {
            bottom: 15px;
            left: 20px;
          }
        }

        @media (max-width: 560px) {
          .college-header {
            padding: 12px;
            min-height: 100px;
            border-radius: 0;
          }

          .college-logo {
            width: 68px;
            height: 68px;
          }

          .header-divider {
            height: 65px;
          }

          .college-title h1 {
            font-size: 17px;
          }

          .college-title p {
            font-size: 14px;
          }

          .login-main {
            padding: 25px 12px 175px;
          }

          .login-card {
            padding: 25px 18px;
            border-radius: 19px;
          }

          .login-title {
            font-size: 34px;
          }

          .login-input-group {
            height: 58px;
          }

          .input-icon {
            width: 52px;
          }

          .login-input-group input {
            font-size: 15px;
            padding: 0 10px;
          }

          .login-options {
            align-items: flex-start;
          }

          .remember-label,
          .forgot-password {
            font-size: 13px;
          }

          .remember-label input {
            width: 19px;
            height: 19px;
          }

          .login-button {
            min-height: 58px;
            font-size: 21px;
          }

          .login-footer {
            flex-direction: column;
            text-align: center;
          }

          .login-footer p,
          .login-footer div {
            font-size: 12px;
          }

          .welcome-section h2 {
            font-size: 35px;
          }

          .welcome-text {
            font-size: 23px;
          }

          .welcome-subtitle {
            font-size: 14px;
          }
        }
      `}</style>

      <div className="login-page">
        <header className="college-header">
          <div className="college-brand">
            <img
              src="/collegelogo.jpeg"
              alt="Government Polytechnic Ambad Logo"
              className="college-logo"
            />

            <div className="header-divider" />

            <div className="college-title">
              <h1>Government Polytechnic, Ambad</h1>
              <p>Dist. Jalna – 431204</p>
            </div>
          </div>

          <div className="college-motto">
            “Education • Skill • Progress”
            <span />
          </div>
        </header>

        <main className="login-main">
          <div className="welcome-section">
            <p className="welcome-text">Welcome to</p>
            <h2>TC Generator</h2>
            <div className="welcome-line" />
            <p className="welcome-subtitle">
              Transfer Certificate Management System
            </p>
          </div>

          <section className="login-card">
            <div className="login-icon">
              <GraduationCap size={76} strokeWidth={1.8} />
              <BookOpen size={65} strokeWidth={1.8} />
            </div>

            <h2 className="login-title">TC Generator</h2>

            <div className="login-subtitle">
              <span />
              <h3>Login to Continue</h3>
              <span />
            </div>

            <form onSubmit={handleSubmit}>
              <div className="login-input-group">
                <div className="input-icon">
                  <UserRound size={25} />
                </div>

                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>

              <div className="login-input-group">
                <div className="input-icon">
                  <LockKeyhole size={25} />
                </div>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={23} /> : <Eye size={23} />}
                </button>
              </div>

              <div className="login-options">
                <label className="remember-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember Me</span>
                </label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={() =>
                    setError(
                      "Please contact the administrator to reset your password."
                    )
                  }
                >
                  Forgot Password?
                </button>
              </div>

              {error && <p className="login-error">{error}</p>}

              <button
                type="submit"
                className="login-button"
                disabled={loading}
              >
                <LogIn size={27} />
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <div className="login-card-footer">
              <span />
              <p>Government Polytechnic, Ambad</p>
              <span />
            </div>
          </section>
        </main>

        <footer className="login-footer">
          <p>
            © 2026 Government Polytechnic, Ambad. All Rights Reserved.
          </p>

          <div>
            <GraduationCap size={20} />
            <span>TC Generator v1.0</span>
          </div>
        </footer>
      </div>
    </>
  );
}