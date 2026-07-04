import { useState } from 'react';

function Register({ onBack }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleRegister = () => {
    if (!name || !email || !password) {
      setError('Please fill all fields!');
      return;
    }
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const exists = users.find(u => u.email === email);
    if (exists) {
      setError('Email already registered!');
      return;
    }
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    setSuccess('Registration successful! Please login.');
    setError('');
    setTimeout(() => onBack(), 2000);
  };

  return (
    <div style={{minHeight:'100vh',background:'#f0f4f8',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div style={{background:'white',padding:'40px',borderRadius:'10px',boxShadow:'0 4px 15px rgba(0,0,0,0.1)',width:'350px'}}>
        <h2 style={{textAlign:'center',color:'#28a745',marginBottom:'30px'}}>📝 Register</h2>
        {error && <p style={{color:'red',textAlign:'center'}}>{error}</p>}
        {success && <p style={{color:'green',textAlign:'center'}}>{success}</p>}
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full Name" style={{width:'100%',padding:'10px',marginBottom:'15px',border:'1px solid #ddd',borderRadius:'5px',boxSizing:'border-box'}} />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" style={{width:'100%',padding:'10px',marginBottom:'15px',border:'1px solid #ddd',borderRadius:'5px',boxSizing:'border-box'}} />
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" style={{width:'100%',padding:'10px',marginBottom:'15px',border:'1px solid #ddd',borderRadius:'5px',boxSizing:'border-box'}} />
        <button onClick={handleRegister} style={{width:'100%',padding:'12px',background:'#28a745',color:'white',border:'none',borderRadius:'5px',cursor:'pointer',fontSize:'16px'}}>Register</button>
        <p style={{textAlign:'center',marginTop:'15px'}}><span onClick={onBack} style={{color:'#007bff',cursor:'pointer'}}>← Back to Login</span></p>
      </div>
    </div>
  );
}

export default Register;
