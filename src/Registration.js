import React from "react";
import { Link } from "react-router-dom";

export default function Registration() {
  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h3 className="text-center mb-4"> Registration page</h3>

        <form>
          <div className="form-outline mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter UserName"
            />
          </div>

          <div className="form-outline mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
            />
          </div>

          <div className="form-outline mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Confirm Password"
            />
          </div>
        </form>

        <Link to={"/dashboard"}>
          <button type="submit" className="btn btn-primary w-100 mb-4">
            Register
          </button>
        </Link>
      </div>
    </div>
  );
}
