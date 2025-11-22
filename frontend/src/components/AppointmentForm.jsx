import React, { useState } from 'react';
import axios from 'axios';

const AppointmentForm = ({ doctor, onCancel, onSuccess }) => {
    const [patientName, setPatientName] = useState('');
    const [appointmentTime, setAppointmentTime] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await axios.post('http://localhost:3000/appointments', {
                appointment: {
                    doctor_id: doctor.id,
                    patient_name: patientName,
                    appointment_time: appointmentTime
                }
            });
            onSuccess();
        } catch (err) {
            setError('Failed to book appointment. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className="form-container">
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Book with {doctor.name}</h2>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Patient Name</label>
                    <input
                        type="text"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        required
                        className="form-input"
                        placeholder="John Doe"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Appointment Time</label>
                    <input
                        type="datetime-local"
                        value={appointmentTime}
                        onChange={(e) => setAppointmentTime(e.target.value)}
                        required
                        className="form-input"
                    />
                </div>

                <div className="form-actions">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="btn btn-secondary"
                        disabled={loading}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? 'Booking...' : 'Confirm Booking'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AppointmentForm;
