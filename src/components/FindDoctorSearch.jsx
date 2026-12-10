import React, { useState } from 'react';

const FindDoctorSearch = ({ onSearch }) => {
    const [specialty, setSpecialty] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(specialty);
    };

    return (
        <div className="find-doctor">
            <input 
                type="text" 
                placeholder="Search by specialty (e.g., Dentist)" 
                value={specialty} 
                onChange={(e) => setSpecialty(e.target.value)} 
            />
            <button onClick={handleSearch}>Search</button>
        </div>
    );
};
export default FindDoctorSearch;