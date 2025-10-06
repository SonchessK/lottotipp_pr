import React, { useEffect, useState } from 'react';

function Test_ListUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const fetchUsers = () => {
    setLoading(true);
    setError(null);
    const token = localStorage.getItem('authToken');
    fetch('http://10.33.7.91:8000/api/users/', {
      headers: token ? { 'Authorization': 'Token ' + token } : {},
    })
      .then((res) => {
        if (!res.ok) throw new Error('Fehler beim Laden der User');
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line
  }, [refresh]);

  if (loading) return <div>Lade Benutzer...</div>;

  return (
    <div>
      <div className="flex items-center mb-2">
        <h2 className="text-xl font-bold mr-4">Benutzerliste</h2>
        <button
          className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
          onClick={() => setRefresh(r => r + 1)}
        >
          Refresh
        </button>
      </div>
      {error ? (
        <div className="text-red-500 mb-2">Fehler: {error}</div>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <span className="text-green-500">{user.username}</span> - Team: {user.team_id}, Rolle: {user.role_id}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Test_ListUsers;