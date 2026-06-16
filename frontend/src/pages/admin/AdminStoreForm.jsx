import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../components/Button';
import FormInput from '../../components/FormInput';
import Toast from '../../components/Toast';
import { clearAdminMessage, createAdminStore, fetchAdminUsers } from '../../features/admin/adminSlice';
import { validateAddress, validateEmail, validateName } from '../../utils/validation';

const initialForm = { name: '', email: '', address: '', ownerId: '' };

export default function AdminStoreForm() {
  const dispatch = useDispatch();
  const { users, loading, error, message } = useSelector((state) => state.admin);
  const owners = users.filter((user) => user.role === 'OWNER');
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    dispatch(fetchAdminUsers({ role: 'OWNER', sortBy: 'name', order: 'asc' }));
  }, [dispatch]);

  const submit = async (event) => {
    event.preventDefault();
    dispatch(clearAdminMessage());
    const nextErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      address: validateAddress(form.address)
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    const payload = { ...form, ownerId: form.ownerId ? Number(form.ownerId) : null };
    const result = await dispatch(createAdminStore(payload));
    if (createAdminStore.fulfilled.match(result)) setForm(initialForm);
  };

  return (
    <section className="content-card narrow">
      <p className="eyebrow">Admin Action</p>
      <h2>Add New Store</h2>
      <Toast type="error">{error}</Toast>
      <Toast>{message}</Toast>
      <form className="stack-form" onSubmit={submit}>
        <FormInput label="Store Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
        <FormInput label="Store Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
        <FormInput label="Address" as="textarea" rows="4" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} error={errors.address} />
        <label className="field">
          <span>Assign Store Owner</span>
          <select className="input" value={form.ownerId} onChange={(e) => setForm({ ...form, ownerId: e.target.value })}>
            <option value="">No owner</option>
            {owners.map((owner) => <option key={owner.id} value={owner.id}>{owner.name} - {owner.email}</option>)}
          </select>
        </label>
        <Button disabled={loading}>{loading ? 'Saving...' : 'Create Store'}</Button>
      </form>
    </section>
  );
}
