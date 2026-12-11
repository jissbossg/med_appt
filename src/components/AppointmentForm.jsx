import React, { useState } from 'react';

const AppointmentForm = ({ doctorId, onSubmit }) => {
    const [formData, setFormData] = useState({ name: '', phone: '', date: '', time: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Pasa los datos al componente padre
        if (onSubmit) {
            onSubmit(formData);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
            <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange} required />
            <input type="date" name="date" onChange={handleChange} required />
            <input type="time" name="time" onChange={handleChange} required />
            <button type="submit">Book Appointment</button>
        </form>
    );
};
export default AppointmentForm;