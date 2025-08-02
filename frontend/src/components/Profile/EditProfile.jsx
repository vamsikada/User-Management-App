import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function EditProfile() {
  const { register, handleSubmit, reset } = useForm();
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    api.get('/users/profile').then(res => reset(res.data));
  }, [reset]);

  const onSubmit = async (data) => {
    const form = new FormData();
    for (const key in data) form.append(key, data[key]);
    await api.put('/users/profile', form);
    alert('Profile updated');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('firstName')} placeholder="First Name" />
      <input type="file" {...register('profileImage')} onChange={e => setPreview(URL.createObjectURL(e.target.files[0]))} />
      {preview && <img src={preview} alt="Preview" width={100} />}
      <button type="submit">Save</button>
    </form>
  );
}
