import { useState } from "react";
import "./Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Login() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  function phoneNumberHandle(e) {
    setPhoneNumber(e.target.value);
  }
  function passwordHandle(e) {
    setPassword(e.target.value);
  }

  const data = {
    title: phoneNumber,
    body: password,
    userId: 1,
  };

  async function onLoginHandle() {
    setError("");
    if (!phoneNumber && !password) {
      setError("Must fill Phone Number and Password");
    }
   else if (!phoneNumber) {
      setError("Must fill Phone Number");
    }
   else if (!password) {
      setError("Must fill Password");
    } else {
      try {
        setLoading(true);
        const urlresponse = await axios.post(
          "https://jsonplaceholder.typicode.com/posts",
          data,
        );
        if (urlresponse.status === 201) {
          localStorage.setItem("token", "fake-token");
          navigate("/home");
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <>
      <div className="login-container">
        <p>Phone Number</p>
        <input type="tel" onChange={phoneNumberHandle} />
        <p>Password</p>
        <input type="password" onChange={passwordHandle} />
        <button onClick={onLoginHandle} disabled={loading}>
          {loading ? "is Loading" : "Login"}
        </button>
        {error && <p className="error-msg">{error}</p>}
      </div>
    </>
  );
}
export default Login;
