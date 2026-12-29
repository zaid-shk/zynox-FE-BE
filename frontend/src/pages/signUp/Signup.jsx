import { useState } from "react";
import signUpApi from "../../api/SignUp";
import { Link, useNavigate } from "react-router";

const Signup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await signUpApi(form);

      navigate("/login");
    } catch (error) {
      setError(error.response?.data?.message || error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="h-screen flex flex-col items-center justify-center gap-5"
    >
      <input
        type="text"
        required
        name="name"
        placeholder="name"
        value={form.name}
        className="border bg-gray-700 w-50 px-3 py-2 outline-0"
        onChange={inputHandler}
      />
      <input
        type="text"
        required
        name="username"
        placeholder="UserName"
        value={form.username}
        className="border bg-gray-700 w-50 px-3 py-2 outline-0"
        onChange={inputHandler}
      />
      <input
        type="email"
        name="email"
        required
        placeholder="you@example.com"
        value={form.email}
        onChange={inputHandler}
        className="border bg-gray-700 w-50 px-3 py-2 outline-0"
      />
      <input
        type="password"
        name="password"
        required
        value={form.password}
        placeholder="Password"
        onChange={inputHandler}
        className="border bg-gray-700 w-50 px-3 py-2 outline-0"
      />
      <input
        type="password"
        name="confirmPassword"
        required
        value={form.confirmPassword}
        placeholder="Confirm Password"
        onChange={inputHandler}
        className="border bg-gray-700 w-50 px-3 py-2 outline-0"
      />

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="h-11 w-50 rounded-md bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-200 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Creating account..." : "Create Account"}
      </button>

      <Link to={"/login"} className="text-white">
        Already Have Account
      </Link>
    </form>
  );
};

export default Signup;