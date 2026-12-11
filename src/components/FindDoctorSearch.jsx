import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FindDoctorSearch = () => {
    const [specialty, setSpecialty] = useState('');
    const navigate = useNavigate();

    const specialties = ['Cardiologist', 'Dermatologist', 'Pediatrician', 'General Physician', 'Dentist'];

    const handleSearch = (e) => {
        e.preventDefault();
        if (specialty) {
            // Navega a la ruta de resultados pasando la especialidad como query param
            navigate(`/doctors?specialty=${specialty}`);
        }
    };

    return (
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px' }}>
            <select 
                value={specialty} 
                onChange={(e) => setSpecialty(e.target.value)}
                required
            >
                <option value="">Select Specialty</option>
                {specialties.map((spec, index) => (
                    <option key={index} value={spec}>{spec}</option>
                ))}
            </select>
            <button type="submit">Search</button>
        </form>
    );
};
export default FindDoctorSearch;