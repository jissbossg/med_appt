import React from 'react';

const DoctorCard = ({ doctor, appointment, onCancel }) => {
    const handleCancel = () => {
        // Elimina la cita de localStorage
        const storedAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
        const updatedAppointments = storedAppointments.filter(app => app.doctorId !== doctor.id);
        localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
        
        // Notifica al componente padre para actualizar el estado
        if (onCancel) {
            onCancel(doctor.id);
        }
    };

    return (
        <div className="doctor-card" style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', margin: '10px' }}>
            <h3>{doctor.name}</h3>
            <p>Specialty: {doctor.specialty}</p>
            {appointment ? (
                <div>
                    <p><strong>Appointment:</strong> {appointment.date} at {appointment.time}</p>
                    <button onClick={handleCancel} style={{ backgroundColor: '#dc3545', color: 'white', padding: '8px' }}>Cancel Appointment</button>
                </div>
            ) : (
                <p>No appointment booked.</p>
            )}
        </div>
    );
};
export default DoctorCard;