import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../components/Button';
import FormInput from '../../components/FormInput';
import Toast from '../../components/Toast';
import { clearAuthMessage, updatePassword } from '../../features/auth/authSlice';
import { validatePassword } from '../../utils/validation';

export default function PasswordPage() {
  const dispatch = useDispatch();
  const { loading, error, message } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ oldPassword: '', newPassword: '' });
  const [errors, setErrors] = useState({});

  const submit = async (event) => {
    event.preventDefault();
    dispatch(clearAuthMessage());
    const nextErrors = { newPassword: validatePassword(form.newPassword) };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    const result = await dispatch(updatePassword(form));
    if (updatePassword.fulfilled.match(result)) setForm({ oldPassword: '', newPassword: '' });
  };

  return (
    <section className="content-card narrow">
      <p className="eyebrow">Account Security</p>
      <h2>Update Password</h2>
      <Toast type="error">{error}</Toast>
      <Toast>{message}</Toast>
      <form className="stack-form" onSubmit={submit}>
        <FormInput label="Old Password" type="password" value={form.oldPassword} onChange={(e) => setForm({ ...form, oldPassword: e.target.value })} />
        <FormInput label="New Password" type="password" value={form.newPassword} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} error={errors.newPassword} />
        <Button disabled={loading}>{loading ? 'Updating...' : 'Update Password'}</Button>
      </form>
    </section>
  );
}
