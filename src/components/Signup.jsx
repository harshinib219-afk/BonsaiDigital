import { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';
import leavesTop from '../assets/topright.png';
import leavesLeft from '../assets/left.png';

function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const navigate = useNavigate();

  const validatePassword = (pwd) => {
    if (pwd.length < 8) return 'Password must be at least 8 characters';
    if (!/[A-Z]/.test(pwd)) return 'Password must contain at least 1 uppercase letter';
    if (!/[a-z]/.test(pwd)) return 'Password must contain at least 1 lowercase letter';
    if (!/[0-9]/.test(pwd)) return 'Password must contain at least 1 number';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) return 'Use special symbols like @, #, $';
    return '';
  };

  const handleSignup = (e) => {
    e.preventDefault();

    const pwdError = validatePassword(password);
    if (pwdError) {
      setPasswordError(pwdError);
      return;
    }

    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    if (name && email && password) {
      alert(`Account created for ${name}!`);
      navigate('/login'); // Redirect to Login page
    } else {
      alert('Please fill all fields');
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (passwordError) setPasswordError('');
  };

  return (
    <div className="login-page">
      <img src={leavesTop} className="leaves-top" alt="" />
      <img src={leavesLeft} className="leaves-left" alt="" />



      <div className="login-box">
        <h1 className="create-account-title">Create Account</h1>

        <form onSubmit={handleSignup}>
          <div className="input-group">
            <label>Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
          </div>

          <div className="input-group">
            <label>Email:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
          </div>

          <div className="input-group">
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Enter your password"
              className={passwordError ? 'input-error' : ''}
            />
            {passwordError && <span className="error-message">{passwordError}</span>}
          </div>

          <div className="input-group">
            <label>Confirm Password:</label>
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm your password" />
          </div>

          <button type="submit" className="signup-page-btn">
            Sign Up →
          </button>
        </form>

        <div className="back-to-login">
          <span>Already have an account?</span>
          <button type="button" className="login-link-btn" onClick={() => navigate('/login')}>
            Login →
          </button>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;