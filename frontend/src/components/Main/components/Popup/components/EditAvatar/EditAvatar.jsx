import { useContext, useRef } from "react";
import CurrentUserContext from "../../../../../../contexts/CurrentUserContext";

export default function EditAvatar() {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);
  const avatarInput = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    handleUpdateAvatar({ avatar: avatarInput.current.value });
  }

  return (
    <form className="popup__form" name="avatar-form" id="edit-avatar-form" noValidate onSubmit={handleSubmit}>
      <label className="popup__field">
        <input ref={avatarInput} className="popup__input popup__input_type_url" id="owner-avatar" name="avatar" placeholder="Link da imagem" required type="url" />
        <span className="popup__error" id="owner-avatar-error"></span>
      </label>
      <button className="button popup__button" type="submit">Salvar</button>
    </form>
  );
}
