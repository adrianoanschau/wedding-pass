import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { api } from "../utils/api";
import { AxiosError } from "axios";

type Guest = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  cpf: string;
  tableNumber: number;
};

function GuestList() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    loadGuests();
  }, []);

  async function loadGuests() {
    try {
      const response = await api.get<Guest[]>("/guests");
      setGuests(response.data);
    } catch (error) {
      alert("Ocorreu um erro ao carregar a lista de convidados.");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const form = event.currentTarget;
      const rawData = Object.fromEntries(new FormData(form).entries());

      const data = {
        ...rawData,
        tableNumber: Number(rawData.tableNumber),
      };

      if (editingId) {
        await api.put(`/guests/${editingId}`, data);
      } else {
        await api.post("/guests", data);
      }

      form.reset();
      setEditingId(null);
      loadGuests();
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        alert(error.response?.data?.message || "Ocorreu um erro ao salvar");
        return;
      }
      alert("Ocorreu um erro ao salvar");
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Tem certeza que deseja excluir?")) return;

    try {
      await api.delete(`/guests/${id}`);
      loadGuests();
    } catch (error: unknown) {
      alert("Ocorreu um erro ao excluir");
    }
  }

  function handleEdit(guest: Guest) {
    setEditingId(guest.id);
    const form = document.getElementById("guest-form") as HTMLFormElement;
    if (form) {
      (form.elements.namedItem("firstName") as HTMLInputElement).value =
        guest.firstName;
      (form.elements.namedItem("lastName") as HTMLInputElement).value =
        guest.lastName;
      (form.elements.namedItem("email") as HTMLInputElement).value =
        guest.email;
      (form.elements.namedItem("cpf") as HTMLInputElement).value = guest.cpf;
      (form.elements.namedItem("tableNumber") as HTMLInputElement).value =
        String(guest.tableNumber);
    }
  }

  function handleCancelEdit() {
    setEditingId(null);
    const form = document.getElementById("guest-form") as HTMLFormElement;
    if (form) form.reset();
  }

  // Estilos reaproveitáveis
  const inputStyle = {
    padding: "8px",
    width: "100%",
    boxSizing: "border-box" as const,
    marginBottom: "10px",
  };
  const btnStyle = {
    padding: "8px 12px",
    cursor: "pointer",
    marginRight: "5px",
    borderRadius: "4px",
  };

  return (
    <div
      style={{ maxWidth: "600px", margin: "0 auto", fontFamily: "sans-serif" }}
    >
      <h3 style={{ color: "#333" }}>
        {editingId ? "Editar Convidado" : "Novo Convidado"}
      </h3>

      <form
        id="guest-form"
        onSubmit={handleSubmit}
        style={{
          border: "1px solid #eee",
          padding: "15px",
          borderRadius: "5px",
          marginBottom: "30px",
          backgroundColor: "#fff",
        }}
      >
        <div style={{ display: "flex", gap: "10px" }}>
          <div style={{ flex: 1 }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontSize: "0.9rem",
              }}
            >
              Nome:
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              required
              style={inputStyle}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontSize: "0.9rem",
              }}
            >
              Sobrenome:
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              required
              style={inputStyle}
            />
          </div>
        </div>

        <label
          style={{ display: "block", marginBottom: "5px", fontSize: "0.9rem" }}
        >
          E-mail:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          style={inputStyle}
        />

        <div style={{ display: "flex", gap: "10px" }}>
          <div style={{ flex: 1 }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontSize: "0.9rem",
              }}
            >
              CPF (só números):
            </label>
            <input
              type="text"
              id="cpf"
              name="cpf"
              maxLength={11}
              required
              style={inputStyle}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontSize: "0.9rem",
              }}
            >
              Nº da Mesa:
            </label>
            <input
              type="number"
              id="tableNumber"
              name="tableNumber"
              required
              style={inputStyle}
            />
          </div>
        </div>

        <div style={{ marginTop: "10px" }}>
          <button
            type="submit"
            style={{
              ...btnStyle,
              backgroundColor: "#007BFF",
              color: "#fff",
              border: "none",
            }}
          >
            {editingId ? "Atualizar" : "Cadastrar"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              style={{
                ...btnStyle,
                backgroundColor: "#ccc",
                color: "#333",
                border: "none",
              }}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <h3 style={{ color: "#333" }}>Lista de Convidados</h3>
      {guests.length === 0 ? (
        <p style={{ color: "#666" }}>Nenhum convidado cadastrado.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {guests.map((guest) => (
            <li
              key={guest.id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "5px",
                marginBottom: "10px",
                backgroundColor: "#fff",
              }}
            >
              <div style={{ marginBottom: "12px" }}>
                <strong style={{ fontSize: "1.1rem", color: "#333" }}>
                  {guest.firstName} {guest.lastName}
                </strong>{" "}
                <br />
                <span
                  style={{
                    fontSize: "0.9rem",
                    color: "#555",
                    display: "inline-block",
                    marginTop: "4px",
                  }}
                >
                  E-mail: {guest.email} | CPF: {guest.cpf} | Mesa:{" "}
                  {guest.tableNumber}
                </span>
              </div>

              <div>
                <button
                  onClick={() => handleEdit(guest)}
                  style={{
                    ...btnStyle,
                    fontSize: "0.8rem",
                    backgroundColor: "#fff",
                    border: "1px solid #007BFF",
                    color: "#007BFF",
                  }}
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(guest.id)}
                  style={{
                    ...btnStyle,
                    fontSize: "0.8rem",
                    backgroundColor: "#fff",
                    border: "1px solid #dc3545",
                    color: "#dc3545",
                  }}
                >
                  Excluir
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default GuestList;
