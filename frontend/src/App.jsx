import React, { useState } from 'react';
import DoctorList from './components/DoctorList';
import AppointmentForm from './components/AppointmentForm';

function App() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [view, setView] = useState('list'); // 'list' or 'form'

  const handleSelectDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setView('form');
  };

  const handleCancel = () => {
    setSelectedDoctor(null);
    setView('list');
  };

  const handleSuccess = () => {
    alert('Appointment booked successfully!');
    setSelectedDoctor(null);
    setView('list');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="container">
          <h1>Hospital Appointments</h1>
        </div>
      </header>

      <main className="container main-content">
        {view === 'list' ? (
          <DoctorList onSelectDoctor={handleSelectDoctor} />
        ) : (
          <AppointmentForm
            doctor={selectedDoctor}
            onCancel={handleCancel}
            onSuccess={handleSuccess}
          />
        )}
      </main>
    </div>
  );
}

export default App;
