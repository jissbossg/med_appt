import React, { useState } from 'react';

const ProfileCard = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({ name: 'John Doe', email: 'john.doe@example.com', phone: '123-456-7890' });

    return (
        <div className="profile-card" style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
            {isEditing ? (
                <form onSubmit={(e) => { e.preventDefault(); setIsEditing(false); }}>
                    <label>Name:</label>
                    <input value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} />
                    <label>Email:</label>
                    <input value={profile.email} onChange={(e) => setProfile({...profile, email: e.target.value})} />
                    <label>Phone:</label>
                    <input value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} />
                    <button type="submit">Save</button>
                </form>
            ) : (
                <div>
                    <h3>{profile.name}</h3>
                    <p>Email: {profile.email}</p>
                    <p>Phone: {profile.phone}</p>
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                </div>
            )}
        </div>
    );
};
export default ProfileCard;