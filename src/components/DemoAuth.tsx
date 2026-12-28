
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { User, Lock } from 'lucide-react';

interface DemoAuthProps {
  onLogin: (user: { name: string; role: string }) => void;
}

const DemoAuth = ({ onLogin }: DemoAuthProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const demoAccounts = [
    { email: 'admin@deneltravel.com', password: 'admin123', name: 'Nelson Adbodjah', role: 'Admin' },
    { email: 'manager@deneltravel.com', password: 'manager123', name: 'Dennis Aggrey Otoo', role: 'Manager' },
    { email: 'agent@deneltravel.com', password: 'agent123', name: 'Travel Agent', role: 'Agent' }
  ];

  const handleLogin = () => {
    const account = demoAccounts.find(acc => acc.email === email && acc.password === password);
    if (account) {
      onLogin({ name: account.name, role: account.role });
    } else {
      alert('Invalid credentials. Try one of the demo accounts shown below.');
    }
  };

  const handleDemoLogin = (account: typeof demoAccounts[0]) => {
    onLogin({ name: account.name, role: account.role });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/70 via-primary/60 to-primary/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <Card className="shadow-2xl border-0">
          <CardHeader className="text-center space-y-4">
            <img 
              src="/lovable-uploads/b9fc0818-7c66-4bfb-8088-f0720bf04751.png" 
              alt="Denel Travel Logo" 
              className="h-20 w-auto mx-auto"
            />
            <CardTitle className="text-2xl text-primary">Denel Travel Dashboard</CardTitle>
            <CardDescription>Access your travel management portal</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  placeholder="Enter your email"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  placeholder="Enter your password"
                />
              </div>
            </div>
            <Button onClick={handleLogin} className="w-full bg-primary hover:bg-primary/90">
              Sign In
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-xl border-0 bg-white/95">
          <CardHeader>
            <CardTitle className="text-lg text-primary">Demo Accounts</CardTitle>
            <CardDescription>Click to login with demo credentials</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {demoAccounts.map((account, index) => (
              <div key={index} className="p-3 border rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => handleDemoLogin(account)}>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-900">{account.name}</p>
                    <p className="text-sm text-gray-600">{account.email}</p>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">{account.role}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DemoAuth;
