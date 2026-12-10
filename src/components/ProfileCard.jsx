import React, { useState } from 'react';

const ProfileCard = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({ name: 'John Doe', phone: '123-456-7890' });

    return (
        <div className="profile-card">
            {isEditing ? (
                <form onSubmit={() => setIsEditing(false)}>
                    <input value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} />
                    <input value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} />
                    <button type="submit">Save</button>
                </form>
            ) : (
                <div>
                    <h3>{profile.name}</h3>
                    <p>{profile.phone}</p>
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                </div>
            )}
        </div>
    );
};
export default ProfileCard;