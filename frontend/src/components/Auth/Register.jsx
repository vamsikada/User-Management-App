import React from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
// Make sure you import the correct CSS file
import Navbar from './../Common/Navbar';

function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      await api.post('/auth/register', data);
      alert('Check your email for verification');
    } catch (e) {
      alert('Registration failed');
    }
  };

  return (
    <div className="form-container">
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <h2>Register</h2>

        <input
          placeholder="First Name"
          {...register('firstName', { required: true })}
        />
        {errors.firstName && <p className="error">First Name is required</p>}

        <input
          placeholder="Last Name"
          {...register('lastName')}
        />

        <input
          placeholder="Email"
          {...register('email', { required: true })}
        />
        {errors.email && <p className="error">Email is required</p>}

        <input
          placeholder="Password"
          type="password"
          {...register('password', { required: true, minLength: 6 })}
        />
        {errors.password && <p className="error">Password is required (min 6 characters)</p>}

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
