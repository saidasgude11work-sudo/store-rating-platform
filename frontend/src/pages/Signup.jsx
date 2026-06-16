import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import FormInput from '../components/FormInput';
import Toast from '../components/Toast';
import { signupUser } from '../features/auth/authSlice';
import { validateAddress, validateEmail, validateName, validatePassword } from '../utils/validation';

export default function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
  const [errors, setErrors] = useState({});

  const setField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      address: validateAddress(form.address),
      password: validatePassword(form.password)
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const result = await dispatch(signupUser(form));
    if (signupUser.fulfilled.match(result)) navigate('/stores');
  };

  return (
    <section className="auth-page">
      <div className="auth-card auth-hero">
        <h1>Register and start rating your favourite stores.</h1>
        <p>Name must be 20-60 characters and password must include uppercase + special character.</p>
      </div>

      <form className="auth-card form-card" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <Toast type="error">{error}</Toast>
        <FormInput label="Full Name" value={form.name} onChange={(e) => setField('name', e.target.value)} error={errors.name} />
        <FormInput label="Email" type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} error={errors.email} />
        <FormInput label="Address" as="textarea" rows="4" value={form.address} onChange={(e) => setField('address', e.target.value)} error={errors.address} />
        <FormInput label="Password" type="password" value={form.password} onChange={(e) => setField('password', e.target.value)} error={errors.password} />
        <Button disabled={loading}>{loading ? 'Creating...' : 'Create Account'}</Button>
        <p className="muted center">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </section>
  );
}
