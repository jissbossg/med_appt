import React from 'react';

const DoctorCard = ({ doctor, onCancel }) => {
    return (
        <div className="doctor-card">
            <h3>{doctor.name}</h3>
            <p>Specialty: {doctor.specialty}</p>
            <p>Date: {doctor.date}</p>
            <button onClick={() => onCancel(doctor.id)}>Cancel Appointment</button>
        </div>
    );
};
export default DoctorCard;