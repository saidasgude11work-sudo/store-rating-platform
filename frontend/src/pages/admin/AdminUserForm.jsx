import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../components/Button';
import FormInput from '../../components/FormInput';
import Toast from '../../components/Toast';
import { clearAdminMessage, createAdminUser } from '../../features/admin/adminSlice';
import { validateAddress, validateEmail, validateName, validatePassword } from '../../utils/validation';

const initialForm = { name: '', email: '', address: '', password: '', role: 'USER' };

export default function AdminUserForm() {
  const dispatch = useDispatch();
  const { loading, error, message } = useSelector((state) => state.admin);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const submit = async (event) => {
    event.preventDefault();
    dispatch(clearAdminMessage());
    const nextErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      address: validateAddress(form.address),
      password: validatePassword(form.password)
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    const result = await dispatch(createAdminUser(form));
    if (createAdminUser.fulfilled.match(result)) setForm(initialForm);
  };

  return (
    <section className="content-card narrow">
      <p className="eyebrow">Admin Action</p>
      <h2>Add New User</h2>
      <Toast type="error">{error}</Toast>
      <Toast>{message}</Toast>
      <form className="stack-form" onSubmit={submit}>
        <FormInput label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
        <FormInput label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
        <FormInput label="Address" as="textarea" rows="4" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} error={errors.address} />
        <FormInput label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} error={errors.password} />
        <label className="field">
          <span>Role</span>
          <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="USER">Normal User</option>
            <option value="OWNER">Store Owner</option>
            <option value="ADMIN">System Admin</option>
          </select>
        </label>
        <Button disabled={loading}>{loading ? 'Saving...' : 'Create User'}</Button>
      </form>
    </section>
  );
}
