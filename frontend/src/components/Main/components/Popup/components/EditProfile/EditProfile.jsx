import { useContext, useState } from "react";
import CurrentUserContext from "../../../../../../contexts/CurrentUserContext";

export default function EditProfile() {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);
  const [name, setName] = useState(currentUser.name || "");
  const [description, setDescription] = useState(currentUser.about || "");

  function handleSubmit(event) {
    event.preventDefault();
    handleUpdateUser({ name, about: description });
  }

  return (
    <form className="popup__form" name="profile-form" id="edit-profile-form" noValidate onSubmit={handleSubmit}>
      <label className="popup__field">
        <input className="popup__input popup__input_type_name" id="owner-name" maxLength="30" minLength="2" name="userName" placeholder="Nome" required type="text" value={name} onChange={(event) => setName(event.target.value)} />
        <span className="popup__error" id="owner-name-error"></span>
      </label>
      <label className="popup__field">
        <input className="popup__input popup__input_type_description" id="owner-description" maxLength="30" minLength="2" name="userDescription" placeholder="Sobre mim" required type="text" value={description} onChange={(event) => setDescription(event.target.value)} />
        <span className="popup__error" id="owner-description-error"></span>
      </label>
      <button className="button popup__button" type="submit">Salvar</button>
    </form>
  );
}
