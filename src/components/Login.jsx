import { useState } from 'react';
import './Login.css';
import logo from '../assets/Bonsailogo.png';
import leavesTop from '../assets/topright.png';
import leavesLeft from '../assets/left.png';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();

    const userData={
      name: email.split('@')[0],
      email:email
    };
    login(userData);
    if (email && password) {
      alert(`Login Successful! Welcome ${email}`);
      navigate('/'); // Redirect to Home
    } else {
      alert('Please enter email and password');
    }
  };

  return (
    <div className="login-page">
      <img src={leavesTop} className="leaves-top" alt="" />
      <img src={leavesLeft} className="leaves-left" alt="" />

     

      <div className="login-box">
        <h1>Welcome Back!</h1>
        <p className="subtitle">Login to continue...</p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email Id</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <div className="forgot">Forget Password?</div>

          <button type="submit" className="login-link-btn">
            LOGIN
          </button>

          <div className="signup-line">
            Don't have an account?
            <button
              type="button"
              className="signup-page-btn"
              onClick={() => navigate('/signup')}
            >
              Sign Up →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;