import React, { useState } from "react";
import "./Login.css";

const Login = ({ onLogin }) => {
    const [form, setForm] = useState({ username: "", password: "" });
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (form.username === "admin" && form.password === "password") {
            onLogin();
        } else {
            setError("Invalid username or password");
        }
    };

    return (
        <div className="login-container">
            <h2>Login to CRM</h2>
            <form onSubmit={handleLogin} className="login-form">
                <input
                    type="text"
                    placeholder="Username"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                />
                <button type="submit" className="btn blue">Login</button>
                {error && <p className="error-text">{error}</p>}
            </form>
        </div>
    );
};

export default Login;