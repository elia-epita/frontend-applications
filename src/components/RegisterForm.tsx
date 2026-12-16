import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";

const RegisterForm = () => {
  const [showPass, setShowPass] = useState(false);

  const [user, setUser] = useState({
    email: "",
    username: "",
    password: "",
    country: "",
    city: "",
    street: "",
  });

  const togglePassword = (event: React.MouseEvent<HTMLSpanElement>) => {
    event.preventDefault();

    setShowPass(!showPass);
  };

  return (
    <React.Fragment>
      <div className="inputs-container">
        <div className="input-container">
          <label id="firstname">First Name</label>
          <input type="text" className="firstname" />
        </div>
        <div className="input-container">
          <label className="email">Email</label>
          <input type="text" className="email" />
        </div>
      </div>
      <div className="inputs-container">
        <div className="input-container">
          <label className="password">Password</label>
          <input type={showPass ? "text" : "password"} className="password" />
          <span
            onClick={(e) => togglePassword(e)}
            style={{ cursor: "pointer" }}
          >
            <span>
              {showPass ? (
                <FontAwesomeIcon
                  icon={faEye}
                  style={
                    {
                      position: "absolute",
                      left: "auto",
                      right: "10px",
                      textindent: "32px",
                      top: "100px",
                    } as React.CSSProperties
                  }
                />
              ) : (
                <FontAwesomeIcon
                  icon={faEyeSlash}
                  style={
                    {
                      position: "absolute",
                      left: "auto",
                      right: "10px",
                      textindent: "32px",
                      top: "100px",
                    } as React.CSSProperties
                  }
                />
              )}
            </span>
          </span>
        </div>
      </div>
      <div className="inputs-container">
        <div className="input-container">
          <label className="country">Country</label>
          <input type="text" className="country" />
        </div>
        <div className="input-container">
          <label className="area">Area</label>
          <input type="text" className="area" />
        </div>
        <div className="input-container">
          <label className="city">City</label>
          <input type="text" className="city" />
        </div>
      </div>
      <button className="submit">submit</button>
      <span
        style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}
      ></span>
    </React.Fragment>
  );
};

export default RegisterForm;