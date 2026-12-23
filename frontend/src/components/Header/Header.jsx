import logo from "../../images/logo.svg";
import { Link } from "react-router-dom";

function Header({ email, isLoggedIn, linkText, linkTo, onSignOut }) {
  return (
    <header className="header page__section">
      <img
        src={logo}
        alt="Logo do Around the U.S."
        className="logo header__logo"
      />
      <div className="header__actions">
        {isLoggedIn ? (
          <>
            <span className="header__email">{email}</span>
            <button className="header__button" type="button" onClick={onSignOut}>Sair</button>
          </>
        ) : (
          <Link className="header__link" to={linkTo}>{linkText}</Link>
        )}
      </div>
    </header>
  );
}

export default Header;
