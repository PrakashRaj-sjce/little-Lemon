import React from 'react';
import BookingForm from './BookingForm';
import './App.css';

function App() {
  return (
    <div className="app">
      <header>
        <h1>Little Lemon Reservations</h1>
      </header>
      <main>
        <BookingForm />
      </main>
    </div>
  );
}

export default App;