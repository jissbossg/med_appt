import React, { useState } from 'react';

const AppointmentForm = () => {
    const [formData, setFormData] = useState({ name: '', phone: '', date: '', time: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Appointment booked successfully!');
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Book Appointment</h2>
            <input type="text" placeholder="Name" required onChange={e => setFormData({...formData, name: e.target.value})} />
            <input type="tel" placeholder="Phone Number" required onChange={e => setFormData({...formData, phone: e.target.value})} />
            <input type="date" required onChange={e => setFormData({...formData, date: e.target.value})} />
            <input type="time" required onChange={e => setFormData({...formData, time: e.target.value})} />
            <button type="submit">Book</button>
        </form>
    );
};
export default AppointmentForm;