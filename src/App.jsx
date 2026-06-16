import { useState, useEffect } from "react";
import UserCard from "./UserCard";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    async function getUsers() {
      const res = await fetch("https://my-api-p4no.onrender.com/users");
      const data = await res.json();
      setUsers(data);
    }
    getUsers();
  }, []);

  async function addUser() {
    const res = await fetch("https://my-api-p4no.onrender.com/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });
    const newUser = await res.json();
    setUsers([...users, newUser]);
    setName("");
    setEmail("");
  }

  async function deleteUser(id) {
    await fetch(`https://my-api-p4no.onrender.com/users/${id}`, {
      method: "DELETE",
    });
    setUsers(users.filter(user => user.id !== id));
  }

  async function updateUser(id, updated) {
    const res = await fetch(`https://my-api-p4no.onrender.com/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    const updatedUser = await res.json();
    setUsers(users.map(user => user.id === id ? updatedUser : user));
  }

  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Users List</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button onClick={addUser}>Add User</button>
      </div>

      <input
        placeholder="Search by name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filtered.map(user => (
        <UserCard
          key={user.id}
          user={user}
          onDelete={deleteUser}
          onUpdate={updateUser}
        />
      ))}
    </div>
  );
}

export default App;