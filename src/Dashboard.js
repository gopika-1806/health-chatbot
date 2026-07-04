function Dashboard({ user, onLogout, onChat }) {
  return (
    <div style={{minHeight:'100vh',background:'#f0f4f8'}}>
      <div style={{background:'#007bff',color:'white',padding:'15px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2 style={{margin:0}}>🏥 HealthBot Dashboard</h2>
        <button onClick={onLogout} style={{padding:'8px 15px',background:'#dc3545',color:'white',border:'none',borderRadius:'5px',cursor:'pointer'}}>Logout</button>
      </div>

      <div style={{padding:'30px'}}>
        <div style={{background:'white',padding:'20px',borderRadius:'10px',marginBottom:'20px',boxShadow:'0 2px 8px rgba(0,0,0,0.1)'}}>
          <h3>Welcome, {user?.name || 'User'}! 👋</h3>
          <p style={{color:'#666'}}>Email: {user?.email || ''}</p>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'15px',marginBottom:'20px'}}>
          <div style={{background:'#007bff',color:'white',padding:'20px',borderRadius:'10px',textAlign:'center'}}>
            <h3>10</h3>
            <p>Diseases Available</p>
          </div>
          <div style={{background:'#28a745',color:'white',padding:'20px',borderRadius:'10px',textAlign:'center'}}>
            <h3>24/7</h3>
            <p>Available</p>
          </div>
          <div style={{background:'#ffc107',color:'white',padding:'20px',borderRadius:'10px',textAlign:'center'}}>
            <h3>Free</h3>
            <p>Health Advice</p>
          </div>
          <div style={{background:'#dc3545',color:'white',padding:'20px',borderRadius:'10px',textAlign:'center'}}>
            <h3>AI</h3>
            <p>Powered Bot</p>
          </div>
        </div>

        <button onClick={onChat} style={{width:'100%',padding:'15px',background:'#007bff',color:'white',border:'none',borderRadius:'10px',cursor:'pointer',fontSize:'18px'}}>
          💬 Start Chatting with HealthBot
        </button>
      </div>
    </div>
  );
}

export default Dashboard;