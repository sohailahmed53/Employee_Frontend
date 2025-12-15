import React from "react";
import "./Login.css";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="login-wrapper">
      <div className="login-box">
        {/* Pills navs */}
        <ul className="nav nav-pills nav-justified mb-3" role="tablist">
          <li className="nav-item" role="presentation">
            <Link
              className="nav-link active"
              id="tab-login"
              data-mdb-pill-init
              to={"/dashboard"}
             
            >
              Login
            </Link>
          </li>

          <li className="nav-item" role="presentation">
            <a
              className="nav-link"
              id="tab-register"
              data-mdb-pill-init
              href="register"
            >
              Register
            </a>
          </li>
        </ul>

        {/* Pills content */}
        <div className="tab-content">
          <div className="tab-pane fade show active" id="pills-login">
            <form>
              {/* Email */}
              <div className="form-outline mb-4">
                <input type="email" id="loginName" className="form-control" />
                <label className="form-label" htmlFor="loginName">
                  Email or username
                </label>
              </div>

              {/* Password */}
              <div className="form-outline mb-4">
                <input
                  type="password"
                  id="loginPassword"
                  className="form-control"
                />
                <label className="form-label" htmlFor="loginPassword">
                  Password
                </label>
              </div>

              {/* Submit */}
              <Link to={"/dashboard"}>
              <button type="submit" className="btn btn-primary w-100 mb-4">
                Sign in
              </button>
              </Link >

              <div className="text-center">
                <p>
                  Not a member? <Link to={"/register"}>Register</Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
