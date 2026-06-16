import { useState } from "react";

function UserCard({ user, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  async function handleUpdate() {
    await onUpdate(user.id, { name, email });
    setEditing(false);
  }

  return (
    <div style={{
      background: "white",
      borderRadius: "10px",
      padding: "20px",
      marginBottom: "15px",
      maxWidth: "400px",
      margin: "0 auto 15px auto",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>
      {editing ? (
        <div>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <input
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <button onClick={handleUpdate} style={{
            background: "green", color: "white",
            border: "none", padding: "8px 16px",
            borderRadius: "6px", cursor: "pointer",
            marginRight: "8px", marginTop: "10px"
          }}>Save</button>
          <button onClick={() => setEditing(false)} style={{
            background: "gray", color: "white",
            border: "none", padding: "8px 16px",
            borderRadius: "6px", cursor: "pointer"
          }}>Cancel</button>
        </div>
      ) : (
        <div>
          <h2 style={{ color: "#333", marginBottom: "10px" }}>{user.name}</h2>
          <p style={{ color: "#666" }}>Email : {user.email}</p>
          <button onClick={() => setEditing(true)} style={{
            marginTop: "10px", background: "blue", color: "white",
            border: "none", padding: "8px 16px",
            borderRadius: "6px", cursor: "pointer", marginRight: "8px"
          }}>Edit</button>
          <button onClick={() => onDelete(user.id)} style={{
            marginTop: "10px", background: "red", color: "white",
            border: "none", padding: "8px 16px",
            borderRadius: "6px", cursor: "pointer"
          }}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default UserCard;