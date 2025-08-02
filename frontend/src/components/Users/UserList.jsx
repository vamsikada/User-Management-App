import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    api.get('/users', { params: { search, page } }).then(res => setUsers(res.data.users));
  }, [search, page]);

  return (
    <div>
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search email" />
      <ul>{users.map(u => <li key={u.id}>{u.email} ({u.role})</li>)}</ul>
      <button onClick={() => setPage(p => Math.max(p - 1, 1))}>Prev</button>
      <button onClick={() => setPage(p => p + 1)}>Next</button>
    </div>
  );
}
