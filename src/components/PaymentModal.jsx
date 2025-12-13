import React, { useState, useEffect } from 'react';
import './PaymentModal.css';
import { 
  FiCreditCard, FiX, FiCheckCircle, FiSmartphone, FiDollarSign,
  FiLock, FiArrowRight
} from 'react-icons/fi';
import { propertiesAPI } from '../api';
import SuccessMessage from './SuccessMessage';

const PaymentModal = ({ propertyId, onSuccess, onClose }) => {
  const [paymentMethod, setPaymentMethod] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });
  const [showAlert, setShowAlert] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [successMessage, setSuccessMessage] = useState({ show: false, message: '' });
  const [paymentAmount] = useState(5000); // Default amount, can be set by admin

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
    setShowAlert(false);
  };

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 9) {
      setSuccessMessage({ 
        show: true, 
        message: 'Please enter a valid phone number' 
      });
      return;
    }
    setShowAlert(true);
  };

  const handleCardSubmit = (e) => {
    e.preventDefault();
    if (!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv || !cardDetails.cardName) {
      setSuccessMessage({ 
        show: true, 
        message: 'Please fill in all card details' 
      });
      return;
    }
    processPayment();
  };

  const handleProceedPayment = async () => {
    setShowAlert(false);
    processPayment();
  };

  const processPayment = async () => {
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(async () => {
      try {
        const response = await propertiesAPI.updatePayment(propertyId, {
          paymentStatus: 'paid',
          paymentMethod: paymentMethod
        });

        if (response.success) {
          setSuccessMessage({ 
            show: true, 
            message: 'Payment successful! Your property is being processed.' 
          });
          
          setTimeout(() => {
            setProcessing(false);
            onSuccess();
          }, 2000);
        } else {
          setProcessing(false);
          setSuccessMessage({ 
            show: true, 
            message: response.message || 'Payment failed. Please try again.' 
          });
        }
      } catch (err) {
        console.error('Payment error:', err);
        setProcessing(false);
        setSuccessMessage({ 
          show: true, 
          message: 'Payment failed. Please try again.' 
        });
      }
    }, 2000);
  };

  return (
    <div className="payment-modal-overlay" onClick={onClose}>
      <div className="payment-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="payment-modal-header">
          <div className="payment-icon-wrapper">
            <FiDollarSign className="payment-icon" />
          </div>
          <h3 className="payment-modal-title">Complete Payment</h3>
          <button className="payment-modal-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="payment-modal-body">
          {processing ? (
            <div className="payment-processing">
              <div className="payment-spinner"></div>
              <p className="processing-text">Processing your payment...</p>
            </div>
          ) : showAlert ? (
            <div className="payment-alert">
              <div className="alert-content">
                <FiSmartphone className="alert-icon" />
                <h4 className="alert-title">Payment Confirmation</h4>
                <p className="alert-message">
                  An amount of <strong>${paymentAmount.toLocaleString()}</strong> will be deducted from your {paymentMethod === 'mtn_momo' ? 'MTN Mobile Money' : 'Orange Money'} account ({phoneNumber}).
                </p>
                <div className="alert-actions">
                  <button 
                    className="alert-btn cancel-alert-btn" 
                    onClick={() => setShowAlert(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    className="alert-btn proceed-btn" 
                    onClick={handleProceedPayment}
                  >
                    <FiArrowRight className="btn-icon" />
                    Proceed
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="payment-amount-section">
                <p className="amount-label">Total Amount</p>
                <p className="amount-value">${paymentAmount.toLocaleString()}</p>
              </div>

              <div className="payment-methods">
                <h4 className="methods-title">Select Payment Method</h4>
                
                <div className="method-options">
                  <label className={`method-option ${paymentMethod === 'mtn_momo' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="mtn_momo"
                      checked={paymentMethod === 'mtn_momo'}
                      onChange={(e) => handlePaymentMethodChange(e.target.value)}
                    />
                    <div className="method-content">
                      <FiSmartphone className="method-icon" />
                      <span className="method-name">MTN Mobile Money</span>
                    </div>
                  </label>

                  <label className={`method-option ${paymentMethod === 'orange_money' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="orange_money"
                      checked={paymentMethod === 'orange_money'}
                      onChange={(e) => handlePaymentMethodChange(e.target.value)}
                    />
                    <div className="method-content">
                      <FiSmartphone className="method-icon" />
                      <span className="method-name">Orange Money</span>
                    </div>
                  </label>

                  <label className={`method-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => handlePaymentMethodChange(e.target.value)}
                    />
                    <div className="method-content">
                      <FiCreditCard className="method-icon" />
                      <span className="method-name">Bank Card</span>
                    </div>
                  </label>
                </div>
              </div>

              {paymentMethod === 'mtn_momo' || paymentMethod === 'orange_money' ? (
                <form className="phone-payment-form" onSubmit={handlePhoneSubmit}>
                  <div className="form-group">
                    <label className="form-label">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="form-input"
                      placeholder="Enter your phone number"
                      required
                      maxLength="15"
                    />
                  </div>
                  <button type="submit" className="submit-payment-btn">
                    Continue
                    <FiArrowRight className="btn-icon" />
                  </button>
                </form>
              ) : paymentMethod === 'card' ? (
                <form className="card-payment-form" onSubmit={handleCardSubmit}>
                  <div className="form-group">
                    <label className="form-label">
                      <FiCreditCard className="label-icon" />
                      Card Number *
                    </label>
                    <input
                      type="text"
                      value={cardDetails.cardNumber}
                      onChange={(e) => setCardDetails({...cardDetails, cardNumber: e.target.value})}
                      className="form-input"
                      placeholder="1234 5678 9012 3456"
                      required
                      maxLength="19"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Expiry Date *</label>
                      <input
                        type="text"
                        value={cardDetails.expiryDate}
                        onChange={(e) => setCardDetails({...cardDetails, expiryDate: e.target.value})}
                        className="form-input"
                        placeholder="MM/YY"
                        required
                        maxLength="5"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">CVV *</label>
                      <input
                        type="text"
                        value={cardDetails.cvv}
                        onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                        className="form-input"
                        placeholder="123"
                        required
                        maxLength="4"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Cardholder Name *</label>
                    <input
                      type="text"
                      value={cardDetails.cardName}
                      onChange={(e) => setCardDetails({...cardDetails, cardName: e.target.value})}
                      className="form-input"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div className="security-note">
                    <FiLock className="security-icon" />
                    <span>Your payment information is secure and encrypted</span>
                  </div>

                  <button type="submit" className="submit-payment-btn">
                    Pay ${paymentAmount.toLocaleString()}
                    <FiArrowRight className="btn-icon" />
                  </button>
                </form>
              ) : null}
            </>
          )}
        </div>

        {/* Success Message */}
        {successMessage.show && (
          <SuccessMessage
            message={successMessage.message}
            onClose={() => setSuccessMessage({ show: false, message: '' })}
          />
        )}
      </div>
    </div>
  );
};

export default PaymentModal;

