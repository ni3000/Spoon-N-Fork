import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const authHeaders = () => ({
    'Content-Type': 'application/json',
    'auth-token': localStorage.getItem('authToken')
});

export default function Profile() {
    const [searchParams] = useSearchParams();
    const [profile, setProfile] = useState(null);
    const [editing, setEditing] = useState(searchParams.get('edit') === 'true');
    const [form, setForm] = useState({ name: '', location: '' });
    const [message, setMessage] = useState('');

    useEffect(() => {
        const loadProfile = async () => {
            setMessage('');
            try {
                const response = await fetch(
                    `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/profile`,
                    { headers: authHeaders() }
                );
                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.error || 'Unable to load profile');
                }

                setProfile(data.user);
                setForm({ name: data.user.name, location: data.user.location });
            } catch (error) {
                setMessage(error.message);
            }
        };

        loadProfile();
    }, []);

    const saveProfile = async (event) => {
        event.preventDefault();
        setMessage('');

        try {
            const response = await fetch(
                `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/profile`,
                {
                    method: 'PUT',
                    headers: authHeaders(),
                    body: JSON.stringify(form)
                }
            );
            const data = await response.json();

            if (!response.ok || !data.success) {
                if (data.errors) {
                    throw new Error(data.errors.map((error) => error.msg).join('. '));
                }
                throw new Error(data.error || 'Unable to update profile');
            }

            setProfile(data.user);
            setEditing(false);
            setMessage('Profile updated successfully');
        } catch (error) {
            setMessage(error.message);
        }
    };

    const onChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    return (
        <div className="d-flex flex-column min-vh-100">
            <Navbar />
            <div className="container flex-grow-1" style={{ marginTop: '120px', maxWidth: '700px' }}>
                <div className="card shadow">
                    <div className="card-header bg-success text-white">
                        <h3 className="mb-0">My Profile</h3>
                    </div>
                    <div className="card-body">
                        {message && (
                            <div className="alert alert-info" role="alert">
                                {message}
                            </div>
                        )}

                        {!profile ? (
                            <p>Loading profile...</p>
                        ) : editing ? (
                            <form onSubmit={saveProfile}>
                                <div className="mb-3">
                                    <label htmlFor="profile-name" className="form-label">Name</label>
                                    <input
                                        id="profile-name"
                                        name="name"
                                        className="form-control"
                                        value={form.name}
                                        onChange={onChange}
                                        minLength={5}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="profile-location" className="form-label">Address</label>
                                    <input
                                        id="profile-location"
                                        name="location"
                                        className="form-control"
                                        value={form.location}
                                        onChange={onChange}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-success me-2">Save</button>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        setEditing(false);
                                        setForm({ name: profile.name, location: profile.location });
                                        setMessage('');
                                    }}
                                >
                                    Cancel
                                </button>
                            </form>
                        ) : (
                            <>
                                <div className="row mb-3">
                                    <div className="col-sm-3 fw-bold">Name</div>
                                    <div className="col-sm-9">{profile.name}</div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-sm-3 fw-bold">Email</div>
                                    <div className="col-sm-9">{profile.email}</div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-sm-3 fw-bold">Address</div>
                                    <div className="col-sm-9">{profile.location}</div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-sm-3 fw-bold">Joined</div>
                                    <div className="col-sm-9">
                                        {profile.date
                                            ? new Date(profile.date).toLocaleDateString('en-IN')
                                            : 'Not available'}
                                    </div>
                                </div>
                                <button className="btn btn-success" onClick={() => setEditing(true)}>
                                    Edit Profile
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
