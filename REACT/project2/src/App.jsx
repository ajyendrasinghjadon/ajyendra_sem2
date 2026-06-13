import React, { useEffect, useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: ''
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration Successful !");
    console.log(formData);
  }

  const containerStyle = {
    maxWidth: '450px',
    margin: '40px auto',
    padding: '25px',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    backgroundColor: '#fff',
    border: '1px solid #eee',
  };

  const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '15px'
  };

  const labelStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: '#444'
  };

  const inputStyle = {
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  const buttonStyle = {
    padding: '12px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'background-color 0.3s'
  };
  return (
      <div style={containerStyle}>
      <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '20px' }}>Contact Us</h2>
      
      <form style={{ display: 'flex', flexDirection: 'column' }} onSubmit={handleSubmit}>
        
        <div style={inputGroupStyle}>
          <label htmlFor="name" style={labelStyle}>Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            onChange={handleChange}
            value={formData.name}
            placeholder="Enter your name"
            required
            style={inputStyle}
          />
        </div>

        <div style={inputGroupStyle}>
          <label htmlFor="email" style={labelStyle}>Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="email@example.com"
            required
            style={inputStyle}
          />
        </div>

        <div style={inputGroupStyle}>
          <label htmlFor="address" style={labelStyle}>Address:</label>
          <textarea
            id="address"
            name="address"
            onChange={handleChange}
            value={formData.address}
            placeholder="Your full address..."
            required
            style={{ ...inputStyle, height: '100px', resize: 'vertical' }}
          />
        </div>

        <button 
          type="submit" 
          onSubmit={handleSubmit}
          style={buttonStyle}
          onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
        >
          Send Message
        </button>

      </form>
    </div>
    );
  }

export default App;