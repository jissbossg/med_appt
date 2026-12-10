import React, { useState } from 'react';

const AppointmentFormIC = () => {
    const [formData, setFormData] = useState({ name: '', phone: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Appointment requested for ${formData.name}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Initial Consultation</h2>
            <input type="text" placeholder="Name" onChange={e => setFormData({...formData, name: e.target.value})} required />
            <input type="tel" placeholder="Phone Number" onChange={e => setFormData({...formData, phone: e.target.value})} required />
            <button type="submit">Submit</button>
        </form>
    );
};
export default AppointmentFormIC;