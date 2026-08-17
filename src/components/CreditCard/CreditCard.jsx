import React from 'react';
import './CreditCard.css';
import bgCardFront from '../../assets/bg-card-front.png';
import bgCardBack from '../../assets/bg-card-back.jpg';

export default function CreditCard({ cardData }) {
  // Extract submitted card data, fallback to placeholders
  const name = cardData.cardholderName.trim() || 'JANE APPLESEED';
  const cvc = cardData.cvc || '000';
  
  // Format Card Number (ensure 16 chars display, pad with '0' if needed or show default placeholder)
  let formattedNumber = '0000 0000 0000 0000';
  if (cardData.cardNumber) {
    const cleanNum = cardData.cardNumber.replace(/\s/g, '');
    // Split into groups of 4
    const chunks = cleanNum.match(/.{1,4}/g) || [];
    formattedNumber = chunks.join(' ');
  }

  // Format Expiry Date
  const month = cardData.expiryMonth || '00';
  const year = cardData.expiryYear || '00';
  const expiryDate = `${month}/${year}`;

  return (
    <div className="credit-card-container">
      {/* Front Card */}
      <div className="card-face card-front" style={{ backgroundImage: `url(${bgCardFront})` }}>
        <div className="card-front-content">
          <div className="card-logo">
            <span className="logo-circle-large" aria-hidden="true"></span>
            <span className="logo-circle-small" aria-hidden="true"></span>
          </div>
          
          <div className="card-number" aria-label={`Card number: ${formattedNumber}`}>
            {formattedNumber}
          </div>
          
          <div className="card-bottom-row">
            <div className="card-holder">
              <span className="sr-only">Cardholder:</span>
              <span className="card-holder-name">{name.toUpperCase()}</span>
            </div>
            <div className="card-expiry">
              <span className="sr-only">Expires:</span>
              <span className="card-expiry-date">{expiryDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Back Card */}
      <div className="card-face card-back" style={{ backgroundImage: `url(${bgCardBack})` }}>
        <div className="card-back-content">
          <span className="sr-only">CVC:</span>
          <span className="card-cvc">{cvc}</span>
        </div>
      </div>
    </div>
  );
}
