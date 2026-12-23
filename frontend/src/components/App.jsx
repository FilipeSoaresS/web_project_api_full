import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import CurrentUserContext from "../contexts/CurrentUserContext";
import api from "../utils/api";
import authApi from "../utils/auth";
import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import Login from "./Login";
import Register from "./Register";
import ProtectedRoute from "./ProtectedRoute";
import InfoTooltip from "./InfoTooltip";

function App() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState({});
  const [cards, setCards] = useState([]);
  const [popup, setPopup] = useState(null);
  const [email, setEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState(() => localStorage.getItem("jwt"));
  const [isTokenChecking, setIsTokenChecking] = useState(() =>
    Boolean(localStorage.getItem("jwt")),
  );
  const [infoTooltip, setInfoTooltip] = useState(null);
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    api.setToken(token);

    if (!token) {
      return;
    }

    let isActive = true;

    authApi
      .getContent(token)
      .then((response) => {
        if (isActive) {
          setEmail(response.email);
          setIsLoggedIn(true);
        }
      })
      .catch(() => {
        if (isActive) {
          localStorage.removeItem("jwt");
          api.setToken(null);
          setToken(null);
          setIsLoggedIn(false);
        }
      })
      .finally(() => {
        if (isActive) setIsTokenChecking(false);
      });

    return () => {
      isActive = false;
    };
  }, [token]);

  useEffect(() => {
    if (!isLoggedIn) {
      return undefined;
    }

    let isActive = true;

    Promise.all([api.getUserInfo(), api.getCardList()])
      .then(([userResponse, cardsResponse]) => {
        if (isActive) {
          setCurrentUser(userResponse.data ?? userResponse);
          setCards(cardsResponse.data ?? cardsResponse);
        }
      })
      .catch(console.error);

    return () => {
      isActive = false;
    };
  }, [isLoggedIn]);

  function handleOpenPopup(nextPopup) {
    setPopup(nextPopup);
  }

  function handleClosePopup() {
    setPopup(null);
  }

  function handleUpdateUser(data) {
    return api
      .setUserInfo(data)
      .then((response) => {
        setCurrentUser(response.data ?? response);
        handleClosePopup();
      })
      .catch(console.error);
  }

  function handleUpdateAvatar(data) {
    return api
      .setUserAvatar(data)
      .then((response) => {
        setCurrentUser(response.data ?? response);
        handleClosePopup();
      })
      .catch(console.error);
  }

  function handleCardLike(card) {
    return api
      .changeLikeCardStatus(card._id, !card.isLiked)
      .then((response) => {
        const updatedCard = response.data ?? response;
        setCards((currentCards) =>
          currentCards.map((currentCard) =>
            currentCard._id === card._id ? updatedCard : currentCard,
          ),
        );
      })
      .catch(console.error);
  }

  function handleCardDelete(card) {
    return api
      .deleteCard(card._id)
      .then(() => {
        setCards((currentCards) =>
          currentCards.filter((currentCard) => currentCard._id !== card._id),
        );
        handleClosePopup();
      })
      .catch(console.error);
  }

  function handleAddPlaceSubmit(data) {
    return api
      .addNewCard(data)
      .then((response) => {
        const newCard = response.data ?? response;
        setCards((currentCards) => [newCard, ...currentCards]);
        handleClosePopup();
      })
      .catch(console.error);
  }

  function handleRegister(userEmail, password) {
    return authApi
      .register(userEmail, password)
      .then(() => {
        setInfoTooltip({ isSuccess: true });
        navigate("/signin");
      })
      .catch(() => setInfoTooltip({ isSuccess: false }));
  }

  function handleLogin(userEmail, password) {
    setLoginError("");

    return authApi
      .authorize(userEmail, password)
      .then(({ token }) => {
        localStorage.setItem("jwt", token);
        api.setToken(token);
        setToken(token);
        setEmail(userEmail);
        setIsLoggedIn(true);
        navigate("/");
      })
      .catch(() => setLoginError("E-mail ou senha incorretos."));
  }

  function handleSignOut() {
    localStorage.removeItem("jwt");
    setToken(null);
    api.setToken(null);
    setIsLoggedIn(false);
    setEmail("");
    setCurrentUser({});
    setCards([]);
    navigate("/signin");
  }

  function handleCloseInfoTooltip() {
    setInfoTooltip(null);
  }

  return (
    <CurrentUserContext.Provider
      value={{ currentUser, handleUpdateUser, handleUpdateAvatar }}
    >
      <div className="page__content">
        <Routes>
          <Route
            path="/signin"
            element={
              isLoggedIn ? (
                <Navigate to="/" replace />
              ) : (
                <>
                  <Header linkText="Cadastre-se" linkTo="/signup" />
                  <Login onLogin={handleLogin} error={loginError} />
                </>
              )
            }
          />
          <Route
            path="/signup"
            element={
              isLoggedIn ? (
                <Navigate to="/" replace />
              ) : (
                <>
                  <Header linkText="Entrar" linkTo="/signin" />
                  <Register onRegister={handleRegister} />
                </>
              )
            }
          />
          <Route
            path="/"
            element={
              <ProtectedRoute
                isLoggedIn={isLoggedIn}
                isChecking={isTokenChecking}
              >
                <>
                  <Header email={email} isLoggedIn onSignOut={handleSignOut} />
                  <Main
                    cards={cards}
                    onCardLike={handleCardLike}
                    onCardDelete={handleCardDelete}
                    onAddPlaceSubmit={handleAddPlaceSubmit}
                    popup={popup}
                    onOpenPopup={handleOpenPopup}
                    onClosePopup={handleClosePopup}
                  />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={<Navigate to={isLoggedIn ? "/" : "/signin"} replace />}
          />
        </Routes>
        {infoTooltip && (
          <InfoTooltip
            isSuccess={infoTooltip.isSuccess}
            onClose={handleCloseInfoTooltip}
          />
        )}
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
