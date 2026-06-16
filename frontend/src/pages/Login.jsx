import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import FormInput from '../components/FormInput';
import Toast from '../components/Toast';
import { loginUser } from '../features/auth/authSlice';

function dashboardPath(role) {
  if (role === 'ADMIN') return '/admin';
  if (role === 'OWNER') return '/owner';
  return '/stores';
}

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ email: '', password: '' });

  useEffect(() => {
    if (user) navigate(dashboardPath(user.role), { replace: true });
  }, [navigate, user]);

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(loginUser(form));
  };

  return (
    <section className="auth-page">
      <div className="auth-card auth-hero">
        <h1>One platform to manage stores, users and ratings.</h1>
        <p>
          Login with role-based access for System Admin, Normal User and Store Owner.
        </p>
        <div className="demo-box">
          <strong>Demo Accounts</strong>
          <span>admin@demo.com / Admin@123</span>
          <span>user@demo.com / User@123</span>
          <span>owner@demo.com / Owner@123</span>
        </div>
      </div>

      <form className="auth-card form-card" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <Toast type="error">{error}</Toast>
        <FormInput
          label="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="you@example.com"
        />
        <FormInput
          label="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Your password"
        />
        <Button disabled={loading}>{loading ? 'Logging in...' : 'Login'}</Button>
        <p className="muted center">Normal user? <Link to="/signup">Create account</Link></p>
      </form>
    </section>
  );
}
