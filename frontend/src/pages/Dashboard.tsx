import { useEffect, useState, type FormEvent } from "react";
import { api } from "../utils/api";

type Guest = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  cpf: string;
  tableNumber: number;
  checkin: boolean;
};

function Dashboard() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  async function fetchGuests(search = "") {
    try {
      const response = await api.get<Guest[]>("/guests", {
        params: { search: search || undefined },
      });
      setGuests(response.data);
    } catch (error) {
      alert("Ocorreu um erro ao carregar os dados do painel.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchGuests();
  }, []);

  function handleSearch(event: FormEvent) {
    event.preventDefault();
    fetchGuests(searchTerm);
  }

  function handleClearSearch() {
    setSearchTerm("");
    fetchGuests("");
  }

  async function handleToggleCheckin(guest: Guest) {
    const newCheckinStatus = !guest.checkin;

    setGuests((prev) =>
      prev.map((g) =>
        g.id === guest.id ? { ...g, checkin: newCheckinStatus } : g,
      ),
    );

    try {
      await api.patch(`/guests/${guest.id}/checkin`, {
        checkin: newCheckinStatus,
      });
    } catch (error: unknown) {
      setGuests((prev) =>
        prev.map((g) =>
          g.id === guest.id ? { ...g, checkin: guest.checkin } : g,
        ),
      );
      alert("Erro ao sincronizar check-in.");
    }
  }

  const totalGuests = guests.length;
  const checkedInCount = guests.filter((guest) => guest.checkin).length;
  const pendingCount = totalGuests - checkedInCount;

  if (loading) {
    return (
      <p style={{ fontFamily: "sans-serif", textAlign: "center" }}>
        Carregando dados...
      </p>
    );
  }

  // Estilos
  const cardContainerStyle = {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap" as const,
    marginTop: "20px",
    marginBottom: "40px",
  };
  const cardStyle = {
    flex: "1 1 200px",
    padding: "20px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    backgroundColor: "#fff",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  };
  const itemStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    border: "1px solid #eee",
    padding: "12px 15px",
    borderRadius: "6px",
    marginBottom: "10px",
  };

  return (
    <div
      style={{ maxWidth: "800px", margin: "0 auto", fontFamily: "sans-serif" }}
    >
      <h3 style={{ color: "#333", margin: 0 }}>Informações</h3>

      {/* Cards */}
      <div style={cardContainerStyle}>
        <div style={{ ...cardStyle, borderLeft: "5px solid #007BFF" }}>
          <span
            style={{
              fontSize: "0.85rem",
              color: "#666",
              fontWeight: "bold",
              textTransform: "uppercase",
            }}
          >
            Total Listado
          </span>
          <h2
            style={{
              margin: "5px 0 0 0",
              fontSize: "1.8rem",
              color: "#007BFF",
            }}
          >
            {totalGuests}
          </h2>
        </div>
        <div style={{ ...cardStyle, borderLeft: "5px solid #28a745" }}>
          <span
            style={{
              fontSize: "0.85rem",
              color: "#666",
              fontWeight: "bold",
              textTransform: "uppercase",
            }}
          >
            Check-ins Realizados
          </span>
          <h2
            style={{
              margin: "5px 0 0 0",
              fontSize: "1.8rem",
              color: "#28a745",
            }}
          >
            {checkedInCount}
          </h2>
        </div>
        <div style={{ ...cardStyle, borderLeft: "5px solid #ffc107" }}>
          <span
            style={{
              fontSize: "0.85rem",
              color: "#666",
              fontWeight: "bold",
              textTransform: "uppercase",
            }}
          >
            Pendentes
          </span>
          <h2
            style={{
              margin: "5px 0 0 0",
              fontSize: "1.8rem",
              color: "#ffc107",
            }}
          >
            {pendingCount}
          </h2>
        </div>
      </div>

      {/* Cabeçalho da Lista com Barra de Busca */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <h3 style={{ color: "#333", margin: 0 }}>Controle de Acesso</h3>

        <form onSubmit={handleSearch} style={{ display: "flex", gap: "5px" }}>
          <input
            type="text"
            placeholder="Buscar por nome..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              width: "200px",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "8px 12px",
              backgroundColor: "#007BFF",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Buscar
          </button>
          {searchTerm && (
            <button
              type="button"
              onClick={handleClearSearch}
              style={{
                padding: "8px 12px",
                backgroundColor: "#dc3545",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Limpar
            </button>
          )}
        </form>
      </div>

      {/* Lista */}
      {guests.length === 0 ? (
        <p
          style={{
            color: "#666",
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            border: "1px solid #eee",
            textAlign: "center",
          }}
        >
          Nenhum convidado encontrado.
        </p>
      ) : (
        <div style={{ backgroundColor: "#fff", borderRadius: "8px" }}>
          {guests.map((guest) => (
            <div
              key={guest.id}
              style={{
                ...itemStyle,
                backgroundColor: guest.checkin ? "#f4fff4" : "#fff",
                borderColor: guest.checkin ? "#c3e6cb" : "#eee",
              }}
            >
              <div>
                <strong style={{ fontSize: "1rem", color: "#333" }}>
                  {guest.firstName} {guest.lastName}
                </strong>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "#666",
                    marginTop: "4px",
                  }}
                >
                  Mesa: <strong>{guest.tableNumber}</strong> | CPF: {guest.cpf}{" "}
                  | {guest.email}
                </div>
              </div>

              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <input
                  type="checkbox"
                  id={`dashboard-checkin-${guest.id}`}
                  checked={Boolean(guest.checkin)}
                  onChange={() => handleToggleCheckin(guest)}
                  style={{ transform: "scale(1.3)", cursor: "pointer" }}
                />
                <label
                  htmlFor={`dashboard-checkin-${guest.id}`}
                  style={{
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    fontWeight: "bold",
                    color: guest.checkin ? "#28a745" : "#666",
                  }}
                >
                  {guest.checkin ? "Confirmado" : "Confirmar"}
                </label>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
