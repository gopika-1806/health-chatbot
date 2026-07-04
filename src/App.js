import React, { useState } from 'react';
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';
import Chatbot from './Chatbot';

export default function App() {
  const [page, setPage] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);

  if (page === 'login') {
    return (
      <Login
        onLogin={(user) => {
          setCurrentUser(user);
          setPage('dashboard');
        }}
        onGoRegister={() => setPage('register')}
      />
    );
  }

  if (page === 'register') {
    return (
      <Register
        onRegister={() => setPage('login')}
        onBack={() => setPage('login')}
      />
    );
  }

  if (page === 'chatbot') {
    return (
      <Chatbot
        onBack={() => setPage('dashboard')}
      />
    );
  }

  return (
    <Dashboard
      user={currentUser}
      onChat={() => setPage('chatbot')}
      onLogout={() => {
        setCurrentUser(null);
        setPage('login');
      }}
    />
  );
}