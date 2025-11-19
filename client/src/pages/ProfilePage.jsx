import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { updateProfile } from '../api/auth.js';
import { useAuth } from '../context/AuthContext.jsx';

const schema = yup.object({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  password: yup.string().nullable().min(6, 'Password must be at least 6 characters').transform((value) => value || undefined),
});

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [serverMessage, setServerMessage] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema), defaultValues: { name: user?.name || '', password: '' } });

  useEffect(() => {
    reset({ name: user?.name || '', password: '' });
  }, [user, reset]);

  const onSubmit = async (data) => {
    setServerMessage('');
    try {
      const payload = { name: data.name };
      if (data.password) payload.password = data.password;
      const updated = await updateProfile(payload);
      setUser(updated);
      setServerMessage('Profile updated successfully');
      reset({ name: updated.name, password: '' });
    } catch (error) {
      setServerMessage(error.message);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-xl bg-white p-8 shadow">
        <h1 className="mb-6 text-2xl font-semibold text-slate-900">Profile</h1>
        <div className="mb-6">
          <p className="text-sm text-slate-500">Email</p>
          <p className="text-lg font-medium text-slate-900">{user?.email}</p>
          <p className="text-sm text-slate-500">Member since {new Date(user?.createdAt || '').toLocaleDateString()}</p>
        </div>
        {serverMessage && <p className="mb-4 rounded bg-slate-50 p-3 text-sm text-slate-700">{serverMessage}</p>}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-slate-700">Name</label>
            <input
              className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 focus:border-primary focus:outline-none"
              {...register('name')}
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              placeholder="Leave blank to keep current password"
              className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 focus:border-primary focus:outline-none"
              {...register('password')}
            />
            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-primary px-6 py-3 font-semibold text-white transition hover:bg-blue-600 disabled:opacity-50"
          >
            {isSubmitting ? 'Updating...' : 'Update Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
