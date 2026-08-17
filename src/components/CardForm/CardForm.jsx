import React, { useState } from 'react';
import './CardForm.css';

export default function CardForm({ onSubmitSuccess }) {
  // Separate local editing form state
  const [formData, setFormData] = useState({
    cardholderName: '',
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvc: ''
  });

  // Local state for validation errors
  const [errors, setErrors] = useState({
    cardholderName: '',
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvc: ''
  });

  // Handle inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'cardholderName') {
      // Name can contain letters, spaces, etc.
      setFormData(prev => ({ ...prev, [name]: value }));
      // Clear error as user types
      if (errors.cardholderName) {
        setErrors(prev => ({ ...prev, cardholderName: '' }));
      }
    } 
    else if (name === 'cardNumber') {
      // Keep only digits
      const digits = value.replace(/\D/g, '');
      const limitedDigits = digits.slice(0, 16);
      // Group by 4
      const formatted = limitedDigits.match(/.{1,4}/g)?.join(' ') || '';
      
      setFormData(prev => ({ ...prev, cardNumber: formatted }));
      if (errors.cardNumber) {
        setErrors(prev => ({ ...prev, cardNumber: '' }));
      }
    } 
    else if (name === 'expiryMonth' || name === 'expiryYear' || name === 'cvc') {
      // Only digits allowed
      const digits = value.replace(/\D/g, '');
      const limit = name === 'cvc' ? 3 : 2;
      const limitedDigits = digits.slice(0, limit);
      
      setFormData(prev => ({ ...prev, [name]: limitedDigits }));
      
      // Clear corresponding error
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: '' }));
      }
    }
  };

  // Run validation
  const validateForm = () => {
    const newErrors = {
      cardholderName: '',
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvc: ''
    };
    let isValid = true;

    // Cardholder Name Validation
    if (!formData.cardholderName.trim()) {
      newErrors.cardholderName = "Cardholder name is required.";
      isValid = false;
    }

    // Card Number Validation
    const cleanCardNum = formData.cardNumber.replace(/\s/g, '');
    if (!cleanCardNum) {
      newErrors.cardNumber = "Card number is required.";
      isValid = false;
    } else if (cleanCardNum.length !== 16) {
      newErrors.cardNumber = "Card number must contain 16 digits.";
      isValid = false;
    }

    // Expiry Month Validation
    if (!formData.expiryMonth) {
      newErrors.expiryMonth = "Can't be blank";
      isValid = false;
    } else {
      const monthNum = parseInt(formData.expiryMonth, 10);
      if (formData.expiryMonth.length !== 2 || monthNum < 1 || monthNum > 12) {
        newErrors.expiryMonth = "Expiry month must be between 01 and 12.";
        isValid = false;
      }
    }

    // Expiry Year Validation
    if (!formData.expiryYear) {
      newErrors.expiryYear = "Can't be blank";
      isValid = false;
    } else if (formData.expiryYear.length !== 2) {
      newErrors.expiryYear = "Expiry year is required.";
      isValid = false;
    }

    // CVC Validation
    if (!formData.cvc) {
      newErrors.cvc = "Can't be blank";
      isValid = false;
    } else if (formData.cvc.length !== 3) {
      newErrors.cvc = "CVC must contain 3 digits.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Clear out spaces for the submitted model
      const submittedData = {
        cardholderName: formData.cardholderName.trim(),
        cardNumber: formData.cardNumber.replace(/\s/g, ''),
        expiryMonth: formData.expiryMonth,
        expiryYear: formData.expiryYear,
        cvc: formData.cvc
      };
      onSubmitSuccess(submittedData);
    }
  };

  return (
    <form className="card-form" onSubmit={handleSubmit} noValidate>
      {/* CARDHOLDER NAME */}
      <div className="form-group">
        <label htmlFor="cardholderName" className="form-label">
          Cardholder Name
        </label>
        <input
          type="text"
          id="cardholderName"
          name="cardholderName"
          placeholder="e.g. Jane Appleseed"
          value={formData.cardholderName}
          onChange={handleChange}
          className={`form-input ${errors.cardholderName ? 'input-error-border' : ''}`}
          aria-invalid={!!errors.cardholderName}
          aria-describedby={errors.cardholderName ? "cardholderName-error" : undefined}
          autoComplete="cc-name"
        />
        {errors.cardholderName && (
          <span className="error-message" id="cardholderName-error" role="alert">
            {errors.cardholderName}
          </span>
        )}
      </div>

      {/* CARD NUMBER */}
      <div className="form-group">
        <label htmlFor="cardNumber" className="form-label">
          Card Number
        </label>
        <input
          type="text"
          id="cardNumber"
          name="cardNumber"
          inputMode="numeric"
          placeholder="e.g. 1234 5678 9123 0000"
          value={formData.cardNumber}
          onChange={handleChange}
          className={`form-input ${errors.cardNumber ? 'input-error-border' : ''}`}
          aria-invalid={!!errors.cardNumber}
          aria-describedby={errors.cardNumber ? "cardNumber-error" : undefined}
          autoComplete="cc-number"
        />
        {errors.cardNumber && (
          <span className="error-message" id="cardNumber-error" role="alert">
            {errors.cardNumber}
          </span>
        )}
      </div>

      {/* EXP DATE & CVC */}
      <div className="form-row">
        {/* EXP DATE */}
        <div className="form-group exp-date-group">
          <span className="form-label" id="expiry-date-label">
            Exp. Date (MM/YY)
          </span>
          <div className="exp-date-inputs">
            <div className="exp-input-wrapper">
              <label htmlFor="expiryMonth" className="sr-only">
                Expiry Month
              </label>
              <input
                type="text"
                id="expiryMonth"
                name="expiryMonth"
                inputMode="numeric"
                placeholder="MM"
                value={formData.expiryMonth}
                onChange={handleChange}
                className={`form-input exp-input ${
                  errors.expiryMonth ? 'input-error-border' : ''
                }`}
                aria-invalid={!!errors.expiryMonth}
                aria-describedby={errors.expiryMonth ? "expiryMonth-error" : undefined}
                aria-labelledby="expiry-date-label"
                autoComplete="cc-exp-month"
              />
            </div>
            <div className="exp-input-wrapper">
              <label htmlFor="expiryYear" className="sr-only">
                Expiry Year
              </label>
              <input
                type="text"
                id="expiryYear"
                name="expiryYear"
                inputMode="numeric"
                placeholder="YY"
                value={formData.expiryYear}
                onChange={handleChange}
                className={`form-input exp-input ${
                  errors.expiryYear ? 'input-error-border' : ''
                }`}
                aria-invalid={!!errors.expiryYear}
                aria-describedby={errors.expiryYear ? "expiryYear-error" : undefined}
                aria-labelledby="expiry-date-label"
                autoComplete="cc-exp-year"
              />
            </div>
          </div>
          {(errors.expiryMonth || errors.expiryYear) && (
            <span
              className="error-message"
              id={errors.expiryMonth ? "expiryMonth-error" : "expiryYear-error"}
              role="alert"
            >
              {errors.expiryMonth || errors.expiryYear}
            </span>
          )}
        </div>

        {/* CVC */}
        <div className="form-group cvc-group">
          <label htmlFor="cvc" className="form-label">
            CVC
          </label>
          <input
            type="text"
            id="cvc"
            name="cvc"
            inputMode="numeric"
            placeholder="e.g. 123"
            value={formData.cvc}
            onChange={handleChange}
            className={`form-input ${errors.cvc ? 'input-error-border' : ''}`}
            aria-invalid={!!errors.cvc}
            aria-describedby={errors.cvc ? "cvc-error" : undefined}
            autoComplete="csc"
          />
          {errors.cvc && (
            <span className="error-message" id="cvc-error" role="alert">
              {errors.cvc}
            </span>
          )}
        </div>
      </div>

      {/* CONFIRM BUTTON */}
      <button type="submit" className="confirm-btn">
        Confirm
      </button>
    </form>
  );
}
