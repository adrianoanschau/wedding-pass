import { useEffect, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import { api } from "../utils/api";

type User = {
  id: string;
  email: string;
  role: "ADMIN" | "CEREMONIALIST";
};

type LoginResponse = {
  token: string;
  user: User;
  message?: string;
};

function Login() {
  const navigate = useNavigate();

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const data = new FormData(event.currentTarget);
      const response = await api.post<LoginResponse>("/auth/login", data);

      if (!response.data.token) {
        alert(response.data.message || "Ocorreu um erro no login");
        return;
      }

      // Salva os dados no storage
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // Redireciona baseado no papel (role) do usuário
      if (response.data.user.role === "ADMIN") {
        navigate("/guests");
      } else {
        navigate("/");
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        const response = error.response;
        alert(response?.data?.message || "Ocorreu um erro no login");
        return;
      }
      alert("Ocorreu um erro no login");
    }
  }

  // Verifica se já está logado ao acessar a página de login
  useEffect(() => {
    const existentToken = localStorage.getItem("token");
    const userString = localStorage.getItem("user");

    if (existentToken && userString) {
      const user = JSON.parse(userString) as User;

      if (user.role === "ADMIN") {
        navigate("/guests");
      } else {
        navigate("/");
      }
    }
  }, [navigate]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f4f4f4",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "40px 30px",
          borderRadius: "8px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "350px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#333",
            marginTop: 0,
          }}
        >
          Entrar
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label
              htmlFor="email"
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
                color: "#555",
              }}
            >
              E-mail:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                boxSizing: "border-box",
                fontSize: "1rem",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="password"
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
                color: "#555",
              }}
            >
              Senha:
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                boxSizing: "border-box",
                fontSize: "1rem",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#007BFF",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              fontSize: "1rem",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
