import { useContext } from "react";
import CurrentUserContext from "../../../../contexts/CurrentUserContext";
import ImagePopup from "../Popup/components/ImagePopup/ImagePopup";

export default function Card({ card, onCardLike, onDeleteClick, onOpenPopup }) {
  const { currentUser } = useContext(CurrentUserContext);
  const { name, link, isLiked, owner } = card;
  const isOwner = (owner?._id ?? owner) === currentUser._id;
  const likeClassName = `card__like-button ${isLiked ? "card__like-button_is-active" : ""}`;
  const imagePopup = { children: <ImagePopup card={card} /> };

  return (
    <li className="card">
      <img className="card__image" src={link} alt={name} onClick={() => onOpenPopup(imagePopup)} />
      {isOwner && <button aria-label="Excluir cartão" className="card__delete-button" type="button" onClick={() => onDeleteClick(card)} />}
      <div className="card__description">
        <h2 className="card__title">{name}</h2>
        <button aria-label="Curtir cartão" type="button" className={likeClassName} onClick={() => onCardLike(card)} />
      </div>
    </li>
  );
}
