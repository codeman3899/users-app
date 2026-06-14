function UserCard({ user }) {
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
      <h2 style={{ color: "#333", marginBottom: "10px" }}>{user.name}</h2>
      <p style={{ color: "#666" }}>Email : {user.email}</p>
      <p style={{ color: "#666" }}>City : {user.address.city}</p>
      <p style={{ color: "#666" }}>Company : {user.company.name}</p>
    </div>
  );
}

export default UserCard;