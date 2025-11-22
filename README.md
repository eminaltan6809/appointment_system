# Hospital Appointment System

A modern, full-stack web application for managing hospital appointments. This system allows patients to book appointments with doctors, view availability, and helps hospital administrators manage the schedule.

## 🚀 Key Features

*   **Doctor Availability**: Real-time view of doctor schedules.
*   **Appointment Booking**: Seamless booking flow for patients.
*   **Admin Dashboard**: Tools for hospital staff to manage doctors and appointments.
*   **Responsive Design**: Optimized for both desktop and mobile devices.

## 🛠️ Tech Stack

### Backend
*   **Framework**: Ruby on Rails 7.1.3
*   **Database**: SQLite3 (Development/Test)
*   **API**: RESTful API architecture
*   **Server**: Puma

### Frontend
*   **Framework**: React 19
*   **Build Tool**: Vite
*   **Styling**: CSS / Tailwind
*   **HTTP Client**: Axios
*   **Testing**: Cypress

## ⚙️ Setup Instructions

### Prerequisites
*   Ruby 3.x
*   Node.js 18+
*   SQLite3

### Backend Setup

1.  Navigate to the root directory:
    ```bash
    cd appointment_system
    ```

2.  Install Ruby dependencies:
    ```bash
    bundle install
    ```

3.  Setup the database:
    ```bash
    rails db:create db:migrate db:seed
    ```

4.  Start the Rails server:
    ```bash
    rails s
    ```
    The API will be available at `http://localhost:3000`.

### Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```

2.  Install Node dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## 🧪 Running Tests

### Backend Tests
Run the Rails test suite:
```bash
rails test
```

### Frontend Tests (Cypress)
1.  Ensure both backend and frontend servers are running.
2.  Open Cypress Test Runner:
    ```bash
    npx cypress open
    ```
3.  Or run tests in headless mode:
    ```bash
    npx cypress run
    ```
