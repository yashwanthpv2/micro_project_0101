import React, { useState } from 'react';
import './App.css';
import CreditCard from './components/CreditCard/CreditCard';
import CardForm from './components/CardForm/CardForm';
import Toast from './components/Toast/Toast';

function App() {
  // Submitted card information state
  const [submittedCard, setSubmittedCard] = useState({
    cardholderName: '',
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvc: ''
  });

  // Success toast state
  const [toast, setToast] = useState({
    show: false,
    message: ''
  });

  // Handle successful form validation and submission
  const handleFormSubmitSuccess = (validData) => {
    setSubmittedCard(validData);
    setToast({
      show: true,
      message: 'Card details updated successfully'
    });
  };

  // Close toast handler
  const handleCloseToast = () => {
    setToast(prev => ({ ...prev, show: false }));
  };

  return (
    <div className="app-container">
      {/* Visual Area (Sidebar on desktop, Header on mobile) */}
      <aside className="sidebar-section">
        <div className="cards-wrapper">
          <CreditCard cardData={submittedCard} />
        </div>
      </aside>

      {/* Main Content Area (Form on right) */}
      <main className="form-section">
        <h1 className="sr-only">Interactive Credit Card Details Entry</h1>
        <div className="form-wrapper">
          <CardForm onSubmitSuccess={handleFormSubmitSuccess} />
        </div>
      </main>

      {/* Success Toast Notification */}
      <Toast 
        show={toast.show} 
        message={toast.message} 
        onClose={handleCloseToast} 
      />
    </div>
  );
}

export default App;
