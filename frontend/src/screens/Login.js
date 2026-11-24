import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom"
import Navbar from '../components/Navbar';
import Footer from '../components/Footer'

function Login() {
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({ email: "", password: "" })

    const handleSubmit = async (event) => {
        event.preventDefault();
        const response = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/loginUser`, {
            method: 'POST',
            headers: {
                'Content-Type': "application/json"
            },
            body: JSON.stringify(credentials)
        })
        const result = await response.json()

        if (!result.success) {
            alert("Enter valid credentials");
            return;
        }

        localStorage.setItem("authToken", result.authToken);
        navigate("/");
    }

    const onChange = (event) => {
        setCredentials({ ...credentials, [event.target.name]: event.target.value })
    }

    return (
        <div className="auth-page">
            <Navbar />
            <main className="auth-main">
                <form className="auth-card" onSubmit={handleSubmit}>
                    <h1 className="auth-title">Welcome back</h1>
                    <p className="auth-subtitle">Sign in to pick up where your appetite left off.</p>

                    <div className="mb-3">
                        <label htmlFor="login-email" className="form-label">Email address</label>
                        <input
                            id="login-email"
                            type="email"
                            className="form-control"
                            name="email"
                            autoComplete="email"
                            value={credentials.email}
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="login-password" className="form-label">Password</label>
                        <input
                            id="login-password"
                            type="password"
                            className="form-control"
                            name="password"
                            autoComplete="current-password"
                            value={credentials.password}
                            onChange={onChange}
                            required
                        />
                    </div>

                    <div className="d-grid gap-3">
                        <button type="submit" className="btn btn-success">Log in</button>
                        <p className="auth-switch">
                            New to Spoon N Fork? <Link to="/createuser">Create an account</Link>
                        </p>
                    </div>
                </form>
            </main>
            <Footer />
        </div>
    )
}

export default Login
