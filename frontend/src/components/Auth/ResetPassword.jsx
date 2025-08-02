import { useForm } from 'react-hook-form';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useEffect, useState } from 'react';

export default function ResetPassword() {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [token, setToken] = useState('');

  useEffect(() => {
    const t = searchParams.get('token');
    if (!t) {
      alert('Invalid or missing token');
      navigate('/login');
    } else {
      setToken(t);
    }
  }, [searchParams, navigate]);

  const onSubmit = async (data) => {
    try {
      await api.post('/auth/password-reset/confirm', {
        token,
        password: data.password,
      });
      alert('Password reset successful. Please login.');
      navigate('/login');
    } catch (err) {
      alert('Failed to reset password. Token may have expired.');
    }
  };

  return (
    <div>
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="password"
          placeholder="New Password"
          {...register('password', { required: true, minLength: 6 })}
        />
        {errors.password && <p>Password must be at least 6 characters</p>}

        <input
          type="password"
          placeholder="Confirm Password"
          {...register('confirmPassword', {
            required: true,
            validate: value => value === watch('password') || "Passwords don't match"
          })}
        />
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}

        <button type="submit">Reset Password</button>
      </form>
    </div>
  );
}
