import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import Popup from "./components/Popup/Popup";
import NewCard from "./components/Popup/components/NewCard/NewCard";
import EditProfile from "./components/Popup/components/EditProfile/EditProfile";
import EditAvatar from "./components/Popup/components/EditAvatar/EditAvatar";
import RemoveCard from "./components/Popup/components/RemoveCard/RemoveCard";
import Card from "./components/Card/Card";

export default function Main({ cards, onCardLike, onCardDelete, onAddPlaceSubmit, popup, onOpenPopup, onClosePopup }) {
  const { currentUser } = useContext(CurrentUserContext);
  const newCardPopup = { title: "Novo cartão", children: <NewCard onAddPlaceSubmit={onAddPlaceSubmit} /> };
  const editProfilePopup = { title: "Editar perfil", children: <EditProfile /> };
  const editAvatarPopup = { title: "Alterar foto do perfil", children: <EditAvatar /> };

  function handleDeleteClick(card) {
    onOpenPopup({ title: "Tem certeza?", children: <RemoveCard onConfirm={() => onCardDelete(card)} /> });
  }

  return (
    <main className="content">
      <section className="profile page__section">
        <div className="profile__avatar-container">
          <img className="profile__image" src={currentUser.avatar} alt="Foto do perfil" />
          <button aria-label="Editar foto do perfil" className="profile__avatar-edit-button" type="button" onClick={() => onOpenPopup(editAvatarPopup)} />
        </div>
        <div className="profile__info">
          <h1 className="profile__title">{currentUser.name}</h1>
          <button aria-label="Editar perfil" className="profile__edit-button" type="button" onClick={() => onOpenPopup(editProfilePopup)} />
          <p className="profile__description">{currentUser.about}</p>
        </div>
        <button aria-label="Adicionar cartão" className="profile__add-button" type="button" onClick={() => onOpenPopup(newCardPopup)} />
      </section>
      <section className="cards page__section">
        <ul className="cards__list">
          {cards.map((card) => <Card key={card._id} card={{ ...card, isLiked: card.likes?.some((like) => (like?._id ?? like) === currentUser._id) ?? card.isLiked }} onCardLike={onCardLike} onDeleteClick={handleDeleteClick} onOpenPopup={onOpenPopup} />)}
        </ul>
      </section>
      {popup && <Popup onClose={onClosePopup} title={popup.title}>{popup.children}</Popup>}
    </main>
  );
}
