import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "@/lib/store";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<'admin' | 'user' | ''>('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) { toast.error('Please select a role'); return; }
    const session = login(email, password, role);
    if (session) {
      toast.success('Login successful!');
      navigate(session.role === 'admin' ? '/admin' : '/dashboard');
    } else {
      toast.error('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="glass-panel p-12 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          <h1 className="text-primary text-4xl font-bold text-center mb-2">Login</h1>
          <p className="text-muted-foreground text-center mb-8 text-sm">Welcome back to ICT Stock Management System</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="form-label">Login As</label>
              <select value={role} onChange={e => setRole(e.target.value as any)} required className="form-input">
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </div>
            <div>
              <label className="form-label">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="form-input" />
            </div>
            <div>
              <label className="form-label">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="form-input" />
            </div>
            <button type="submit" className="btn-gold w-full mt-4">Login</button>
          </form>

          <p className="text-center mt-6 text-muted-foreground text-sm">
            Don't have an account? <Link to="/register" className="text-primary font-semibold hover:underline">Register here</Link>
          </p>
          <p className="text-center mt-2">
            <Link to="/" className="text-primary text-sm hover:underline">Back to Home</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
