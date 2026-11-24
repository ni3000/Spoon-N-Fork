import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function SignUp() {
    const [credentials, setCredentials] = useState({ name: "", email: "", password: "", geolocation: "" })

    const handleSubmit = async (event) => {
        event.preventDefault();
        const response = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/createuser`, {
            method: 'POST',
            headers: {
                'Content-Type': "application/json"
            },
            body: JSON.stringify({
                name: credentials.name,
                email: credentials.email,
                password: credentials.password,
                location: credentials.geolocation
            })
        })
        const result = await response.json()

        if (!result.success) {
            alert("Failed to create user")
            return;
        }

        alert("Account created. You can now log in.")
    }

    const onChange = (event) => {
        setCredentials({ ...credentials, [event.target.name]: event.target.value })
    }

    return (
        <div className="auth-page">
            <Navbar />
            <main className="auth-main">
                <form className="auth-card" onSubmit={handleSubmit}>
                    <h1 className="auth-title">Create your account</h1>
                    <p className="auth-subtitle">A few details and your next favorite meal is just a click away.</p>

                    <div className="mb-3">
                        <label htmlFor="signup-name" className="form-label">Name</label>
                        <input
                            id="signup-name"
                            type="text"
                            className="form-control"
                            placeholder="Your name"
                            name="name"
                            autoComplete="name"
                            minLength={5}
                            value={credentials.name}
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="signup-email" className="form-label">Email address</label>
                        <input
                            id="signup-email"
                            type="email"
                            className="form-control"
                            placeholder="you@example.com"
                            name="email"
                            autoComplete="email"
                            value={credentials.email}
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="signup-password" className="form-label">Password</label>
                        <input
                            id="signup-password"
                            type="password"
                            className="form-control"
                            placeholder="At least 5 characters"
                            name="password"
                            autoComplete="new-password"
                            minLength={5}
                            value={credentials.password}
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="signup-address" className="form-label">Delivery address</label>
                        <input
                            id="signup-address"
                            type="text"
                            className="form-control"
                            placeholder="Street, city"
                            name="geolocation"
                            autoComplete="street-address"
                            value={credentials.geolocation}
                            onChange={onChange}
                            required
                        />
                    </div>

                    <div className="d-grid gap-3">
                        <button type="submit" className="btn btn-success">Create account</button>
                        <p className="auth-switch">
                            Already have an account? <Link to="/loginUser">Log in</Link>
                        </p>
                    </div>
                </form>
            </main>
            <Footer />
        </div>
    )
}

export default SignUp
