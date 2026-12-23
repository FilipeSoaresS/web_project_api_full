import { useState } from "react";
import { Link } from "react-router-dom";

function Register({ onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onRegister(email, password);
  }

  return (
    <main className="auth">
      <h1 className="auth__title">Cadastre-se</h1>
      <form className="auth__form" name="register-form" onSubmit={handleSubmit}>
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
            autoComplete="new-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        <button className="auth__button" type="submit">Cadastrar</button>
      </form>
      <p className="auth__caption">
        Já é membro? <Link className="auth__link" to="/signin">Entre aqui</Link>
      </p>
    </main>
  );
}

export default Register;
