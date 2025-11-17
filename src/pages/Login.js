import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function Login() {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [step, setStep] = useState('email'); // 'email', 'code', 'password'
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const checkIfUserExists = (email) => {
    return localStorage.getItem(`user_${email}`) !== null;
  };

  const generateCode = () => Math.floor(100000 + Math.random() * 900000).toString();

  const handleSendCode = () => {
    if (!email.includes('@')) {
      setMessage('Please enter a valid email');
      return;
    }
    const userExists = checkIfUserExists(email);
    setIsSignUp(!userExists);
    const verificationCode = generateCode();
    // Simulate sending email
    localStorage.setItem(`code_${email}`, verificationCode);
    alert(`Verification code sent to ${email}: ${verificationCode}`); // In real app, don't show code
    setStep('code');
    setMessage(`Code sent! Check your email. ${userExists ? 'Login' : 'Sign up'} mode detected.`);
  };

  const handleVerifyCode = () => {
    const storedCode = localStorage.getItem(`code_${email}`);
    if (code === storedCode) {
      if (isSignUp) {
        setStep('password');
        setMessage('Code verified! Set your password.');
      } else {
        // Login
        const existingUser = localStorage.getItem(`user_${email}`);
        if (existingUser) {
          localStorage.setItem('user', existingUser);
          navigate('/contacts');
        } else {
          setMessage('Account not found. Please try signing up.');
        }
      }
    } else {
      setMessage('Invalid code. Try again.');
    }
  };

  const handleSetPassword = (e) => {
    e.preventDefault();
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters');
      return;
    }
    // Sign up successful
    const userData = JSON.stringify({ email, name: email.split('@')[0], password });
    localStorage.setItem(`user_${email}`, userData);
    localStorage.setItem('user', userData);
    setMessage('Account created successfully! You can now login.');
    setIsSignUp(false);
    resetForm();
  };

  const resetForm = () => {
    setStep('email');
    setCode('');
    setPassword('');
    setMessage('');
  };

  return (
    <div className="login-container" style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f0f0f0'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        width: '300px'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>
          {isSignUp ? 'Sign Up' : 'Login'}
        </h2>
        {step === 'email' && (
          <p style={{ textAlign: 'center', marginBottom: '15px', fontSize: '14px', color: '#666' }}>
            {isSignUp ? 'Creating new account' : 'Welcome back'}
          </p>
        )}
        {message && (
          <div style={{
            padding: '10px',
            marginBottom: '15px',
            backgroundColor: message.includes('Invalid') ? '#ffebee' : '#e8f5e8',
            color: message.includes('Invalid') ? '#c62828' : '#2e7d32',
            borderRadius: '5px',
            textAlign: 'center'
          }}>
            {message}
          </div>
        )}
        {step === 'email' && (
          <>
            <div style={{ marginBottom: '15px' }}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  fontSize: '16px'
                }}
                required
              />
            </div>
            <button
              onClick={handleSendCode}
              style={{
                width: '100%',
                padding: '10px',
                backgroundColor: '#0088cc',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '16px',
                cursor: 'pointer',
                marginBottom: '10px'
              }}
            >
              Send Verification Code
            </button>
          </>
        )}
        {step === 'code' && (
          <>
            <div style={{ marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="Enter 6-digit code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                maxLength="6"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  fontSize: '16px',
                  textAlign: 'center'
                }}
                required
              />
            </div>
            <button
              onClick={handleVerifyCode}
              style={{
                width: '100%',
                padding: '10px',
                backgroundColor: '#0088cc',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '16px',
                cursor: 'pointer',
                marginBottom: '10px'
              }}
            >
              Verify Code
            </button>
            <button
              onClick={resetForm}
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                color: '#666',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              Back
            </button>
          </>
        )}
        {step === 'password' && (
          <form onSubmit={handleSetPassword}>
            <div style={{ marginBottom: '15px' }}>
              <input
                type="password"
                placeholder="Set Password (min 6 chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  fontSize: '16px'
                }}
                required
              />
            </div>
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '10px',
                backgroundColor: '#0088cc',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '16px',
                cursor: 'pointer',
                marginBottom: '10px'
              }}
            >
              Complete Sign Up
            </button>
            <button
              type="button"
              onClick={resetForm}
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                color: '#666',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              Back
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;