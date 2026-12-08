import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";

export default function SignInSignUp() {
  const navigate = useNavigate();
  const { signIn, signUp } = useStudentStore();

  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ email: "", password: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isLogin) {
      await signIn(form.email, form.password);
    } else {
      await signUp(form.email, form.password);
    }
  }

  return (
    <div className="hf bg20 fyc p2">
      <form
        onSubmit={handleSubmit}
        className="flex bg72 p3 br2"
        style={{ width: "360px" }}
      >
        <h3 style={{ color: "skyblue" }}>
          {isLogin ? "Sign In" : "Sign Up"}
        </h3>

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <div className="fxc jsb mt2">
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="bg31 btn2"
          >
            {isLogin ? "Go to Sign Up" : "Go to Sign In"}
          </button>
          <button type="submit" className="bg50 btn2">
            {isLogin ? "Sign In" : "Sign Up"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate("/students")}
          className="bg50 btn2 mt2"
          style={{ width: "100%" }}
        >
          Continue as Guest
        </button>
      </form>
    </div>
  );
}