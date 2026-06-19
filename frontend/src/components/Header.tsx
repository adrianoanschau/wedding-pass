import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        borderBottom: "1px solid #ccc",
        marginBottom: "20px",
      }}
    >
      <h2 style={{ margin: 0, fontSize: "1.5rem" }}>Gestão de Eventos</h2>

      <nav style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        {/* Mostra apenas para ADMIN */}
        {user?.role === "ADMIN" && (
          <span
            style={{
              textDecoration: "none",
              color: "#007BFF",
              fontWeight: "bold",
            }}
          >
            Gestão de Convidados
          </span>
        )}

        {/* Mostra apenas para CEREMONIALIST */}
        {user?.role === "CEREMONIALIST" && (
          <span
            style={{
              textDecoration: "none",
              color: "#007BFF",
              fontWeight: "bold",
            }}
          >
            Check-in
          </span>
        )}

        <button
          type="button"
          onClick={handleLogout}
          style={{
            padding: "5px 10px",
            cursor: "pointer",
            border: "1px solid #dc3545",
            backgroundColor: "#fff",
            color: "#dc3545",
            borderRadius: "4px",
          }}
        >
          Sair
        </button>
      </nav>
    </header>
  );
}

export default Header;
