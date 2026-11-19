import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function SignUp() {
    const [credentials, setCredentials] = useState({ name: "", email: "", password: "", geolocation: "" })

    const handleSubmit = async (e) => {
        e.preventDefault();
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
        const json = await response.json()
        console.log(json)

        if (!json.success) {
            alert("Failed to create user")
        }
        else {
            alert("User created successfully")

        }
    }

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value })
    }

    return (
        <>

            <div style={{ backgroundImage: 'url("https://images.pexels.com/photos/1565982/pexels-photo-1565982.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")', backgroundSize: 'cover', height: '100vh' }}>
                <Navbar />
                <div className='container'>
                    <form className='w-50 mt-5 m-auto bg-dark border-success rounded' onSubmit={handleSubmit}>
                        <div className='bg-success rounded'><h1 className='text-center text-white'>Register Here</h1></div>
                        <div className="mb-3 container mt-3">
                            <label htmlFor="name" >Name:</label>
                            <input type="text" className="form-control" placeholder="enter name"
                                name='name'
                                value={credentials.name}
                                onChange={onChange} />
                        </div>
                        <div className="mb-3 container">
                            <label htmlFor="exampleInputEmail1">Email address:</label>
                            <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="enter email"
                                name='email'
                                value={credentials.email}
                                onChange={onChange} />
                        </div>
                        <div className="mb-3 container">
                            <label htmlFor="exampleInputPassword1">Password:</label>
                            <input type="password" className="form-control" id="exampleInputPassword1" placeholder="password"
                                name='password'
                                value={credentials.password}
                                onChange={onChange} />
                        </div>
                        <div className="mb-3 container">
                            <label htmlFor="exampleInputPassword1">Address:</label>
                            <input type="address" className="form-control" placeholder="address"
                                name='geolocation'
                                value={credentials.geolocation}
                                onChange={onChange} />
                        </div>

                        <div className='text-center'>
                            <button type="submit" className="m-3 btn btn-success text-white">Sign Up</button>

                            <Link to="/loginUser">
                                <button className='m-3 btn btn-danger'>Already a User</button>
                            </Link>
                        </div>

                    </form>
                </div>

            </div>
            <Footer />
        </>
    )
}

export default SignUp