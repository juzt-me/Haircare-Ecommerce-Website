import React from 'react';
import './Login.css';

const Login = ({ setUser, setCurrentPage }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name') || formData.get('email').split('@')[0];
    setUser({ name, email: formData.get('email') });
    setCurrentPage('home');
  };

  return (
    <section className="login-section">
      <div className="container">
        <div className="login-container">
          <div className="login-image">
            <img src="/natural-ingredients.jpg" alt="Natural haircare" />
          </div>
          
          <div className="login-form">
            <h2>Login</h2>
            <p>Welcome back to NaturalCare</p>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input type="text" name="name" placeholder="Full Name" required />
              </div>
              
              <div className="form-group">
                <input type="email" name="email" placeholder="Email Address" required />
              </div>
              
              <div className="form-group">
                <input type="password" name="password" placeholder="Password" required />
              </div>
              
              <button type="submit" className="btn btn-primary login-btn">
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;