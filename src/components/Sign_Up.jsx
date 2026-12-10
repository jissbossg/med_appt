import React, { useState } from 'react';

const Sign_Up = () => {
    const [formData, setFormData] = useState({ role: 'patient', name: '', email: '', phone: '', password: '' });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('https://api.stayhealthy.com/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) alert('Registration successful! Please login.');
        } catch (error) {
            console.error('Error registering', error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="signup-form">
            <h2>Sign Up</h2>
            <select name="role" onChange={handleChange} value={formData.role}>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
            </select>
            <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
            <input type="tel" name="phone" placeholder="Phone" onChange={handleChange} required />
            <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
            <button type="submit">Register</button>
        </form>
    );
};
export default Sign_Up;