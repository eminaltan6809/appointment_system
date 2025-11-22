import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DoctorList = ({ onSelectDoctor }) => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await axios.get('http://localhost:3000/doctors');
                setDoctors(response.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch doctors');
                setLoading(false);
            }
        };

        fetchDoctors();
    }, []);

    if (loading) return <div className="loading">Loading doctors...</div>;
    if (error) return <div className="error-message">{error}</div>;

    return (
        <div className="grid">
            {doctors.map((doctor) => (
                <div
                    key={doctor.id}
                    className="card"
                    onClick={() => onSelectDoctor(doctor)}
                >
                    <h3>{doctor.name}</h3>
                    <p>{doctor.specialization}</p>
                    <button className="btn btn-primary">
                        Book Appointment
                    </button>
                </div>
            ))}
        </div>
    );
};

export default DoctorList;
