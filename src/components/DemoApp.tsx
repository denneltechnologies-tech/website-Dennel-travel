
import { useState } from 'react';
import DemoAuth from './DemoAuth';
import Dashboard from './Dashboard';

const DemoApp = () => {
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);

  const handleLogin = (userData: { name: string; role: string }) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return <DemoAuth onLogin={handleLogin} />;
};

export default DemoApp;
