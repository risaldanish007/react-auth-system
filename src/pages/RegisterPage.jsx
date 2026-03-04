import { useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { validateEmail, validateUsername, validatePassword, validateFullName } from "../utils/Validation.js";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterPage() {
  const { register, checkUsername } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "", fullName: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateUsername(form.username)) return setError("Username must be 3-20 chars");
    if (!validateEmail(form.email)) return setError("Invalid email");
    if (!validatePassword(form.password)) return setError("Password too short");
    if (!validateFullName(form.fullName)) return setError("Full name too short");

    try {
      const usernameTaken = await checkUsername(form.username);
      if (usernameTaken) return setError("Username already exists");

      const emailTaken = await fetch(`http://localhost:3001/users?email=${form.email}`)
        .then(res => res.json())
        .then(data => data.length > 0);
      if (emailTaken) return setError("Email already registered");

      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-96">
        <h1 className="text-xl font-bold mb-4">Register</h1>
        {error && <p className="text-red-500">{error}</p>}
        <input
          type="text"
          placeholder="Username"
          className="border p-2 w-full mb-3 rounded"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          type="text"
          placeholder="Full Name"
          className="border p-2 w-full mb-3 rounded"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3 rounded"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3 rounded"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button className="bg-green-500 text-white p-2 w-full rounded">Register</button>

        <p className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}