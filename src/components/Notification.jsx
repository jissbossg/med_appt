import React, { useState, useEffect } from 'react';

const Notification = () => {
    const [message, setMessage] = useState('');
    const [isVisible, setIsVisible] = useState(false);

    // Simula la carga de una notificación (ej. recordatorio de cita)
    useEffect(() => {
        // En un caso real, esto podría hacer un fetch al backend
        const timer = setTimeout(() => {
            setMessage("Reminder: You have an upcoming appointment tomorrow at 10:00 AM.");
            setIsVisible(true);
        }, 2000); // Aparece después de 2 segundos

        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="notification-banner" style={{
            position: 'fixed',
            top: '80px', // Justo debajo de la barra de navegación
            right: '20px',
            backgroundColor: '#ff9800', // Color naranja para advertencia/recordatorio
            color: 'white',
            padding: '15px 20px',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            maxWidth: '400px'
        }}>
            <span style={{ fontSize: '20px' }}>🔔</span>
            <span style={{ fontSize: '14px', fontFamily: 'Arial, sans-serif' }}>{message}</span>
            <button 
                onClick={() => setIsVisible(false)} 
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    marginLeft: 'auto'
                }}
            >
                ×
            </button>
        </div>
    );
};

export default Notification;