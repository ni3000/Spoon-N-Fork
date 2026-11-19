import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom"
import Navbar from '../components/Navbar';
import Footer from '../components/Footer'

function Login() {
    let navigate = useNavigate();
    const [credentials, setCredentials] = useState({ email: "", password: "" })

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/loginUser`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': "application/json"
                },
                body: JSON.stringify({
                    email: credentials.email, 
                    password: credentials.password,
                })
            })
        const json = await response.json()
        console.log(json)

        if (!json.success) {
            alert("Enter Valid credentials");
        }
        if (json.success) {
            localStorage.setItem("authToken", json.authToken);
            console.log(localStorage.getItem("authToken"));
            navigate("/");
        }
    }

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value })
    }

    return (
        <>
            <div style={{ backgroundImage: 'url("https://images.pexels.com/photos/326278/pexels-photo-326278.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")', height: '100vh', backgroundSize: 'cover' }}>
                <div>
                    <Navbar />
                </div>
                <div className='container'>
                    <form className='w-25 m-auto mt-5 border bg-dark border rounded' onSubmit={handleSubmit}>
                        <div className="m-3">
                            <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                            <input type="email" className="form-control" name='email' value={credentials.email} onChange={onChange} aria-describedby="emailHelp" />
                            <div id="emailHelp" className="form-text">We'll never share your email with anyone.</div>
                        </div>
                        <div className="m-3">
                            <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                            <input type="password" className="form-control" value={credentials.password} onChange={onChange} name='password' />
                        </div>
                        <div className='text-center'>
                            <button type="submit" className="m-3 btn btn-success text-white">Login</button>
                            <Link to="/createuser" className="m-3 mx-1 btn btn-danger">New User</Link>
                        </div>

                    </form>

                </div>
            </div>
            {/* */}
            <Footer />
        </>
    )
}

export default Login



 /* <div className='container w-75'>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="exampleInputEmail1">Email address</label>
                        <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="enter email"
                            name='email'
                            value={credentials.email}
                            onChange={onChange} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleInputPassword1">Password</label>
                        <input type="password" className="form-control" id="exampleInputPassword1" placeholder="password"
                            name='password'
                            value={credentials.password}
                            onChange={onChange} />
                    </div>

                    <button type="submit" className="m-3 btn btn-success">Login</button>
                    <Link to="/createuser">
                        <button className='m-3 btn btn-danger'>I'm a new User</button>
                    </Link>
                    <Link to="/">
                        <button className='m-3 btn btn-secondary'>Home</button>
                    </Link>
                </form>
            </div> */