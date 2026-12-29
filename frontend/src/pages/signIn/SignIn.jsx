import { useState } from "react";
import { Link, useNavigate } from "react-router";
import signInApi from "../../api/SignIn";

const SignIn = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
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

    try {
      setLoading(true);
      setError("");

      const response = await signInApi(form);

      if (response.success === true) {
        navigate("/dashboard", {
          replace: true,
        });
      } else {
        setError(response.message || "Sign in failed");
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="h-screen w-screen flex flex-col gap-5 items-center justify-center"
    >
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

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="h-11 w-50 rounded-md bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-200 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>

      <Link to={"/register"} className="text-white">
        Dont Have any Account
      </Link>
    </form>
  );
};

export default SignIn;