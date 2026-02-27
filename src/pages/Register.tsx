import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser, registerAdmin } from "@/lib/store";
import { toast } from "sonner";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<'admin' | 'user' | ''>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dept, setDept] = useState('');
  const [designation, setDesignation] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (role === 'admin') {
        registerAdmin({ name, email, phone, designation, password });
      } else {
        registerUser({ name, email, phone, dept, password });
      }
      toast.success('Registration successful! You can now login.');
      navigate('/login');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="glass-panel p-12 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          <h1 className="text-primary text-4xl font-bold text-center mb-2">Register</h1>
          <p className="text-muted-foreground text-center mb-8 text-sm">Create your account</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="form-label">Register As</label>
              <select value={role} onChange={e => setRole(e.target.value as any)} required className="form-input">
                <option value="">Select Role</option>
                <option value="user">Student/User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label className="form-label">Full Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required className="form-input" />
            </div>
            <div>
              <label className="form-label">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="form-input" />
            </div>
            <div>
              <label className="form-label">Phone Number</label>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} required className="form-input" />
            </div>
            {role !== 'admin' && (
              <div>
                <label className="form-label">Department</label>
                <input type="text" value={dept} onChange={e => setDept(e.target.value)} className="form-input" />
              </div>
            )}
            {role === 'admin' && (
              <div>
                <label className="form-label">Designation</label>
                <input type="text" value={designation} onChange={e => setDesignation(e.target.value)} className="form-input" />
              </div>
            )}
            <div>
              <label className="form-label">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="form-input" />
            </div>
            <button type="submit" className="btn-gold w-full">Register</button>
          </form>

          <p className="text-center mt-6 text-muted-foreground text-sm">
            Already have an account? <Link to="/login" className="text-primary font-semibold hover:underline">Login here</Link>
          </p>
          <p className="text-center mt-2">
            <Link to="/" className="text-primary text-sm hover:underline">Back to Home</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
