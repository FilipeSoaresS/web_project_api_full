import { useState } from "react";
import { Link } from "react-router-dom";

function Login({ onLogin, error }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onLogin(email, password);
  }

  return (
    <main className="auth">
      <h1 className="auth__title">Entrar</h1>
      <form className="auth__form" name="login-form" onSubmit={handleSubmit}>
        <label className="auth__field">
          <input
            className="auth__input"
            type="email"
            name="email"
            placeholder="E-mail"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label className="auth__field">
          <input
            className="auth__input"
            type="password"
            name="password"
            placeholder="Senha"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {error && <span className="auth__error">{error}</span>}
        <button className="auth__button" type="submit">Entrar</button>
      </form>
      <p className="auth__caption">
        Ainda não é membro? <Link className="auth__link" to="/signup">Inscreva-se aqui</Link>
      </p>
    </main>
  );
}

export default Login;
