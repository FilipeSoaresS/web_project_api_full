export default function RemoveCard({ onConfirm }) {
  function handleSubmit(event) {
    event.preventDefault();
    onConfirm();
  }

  return (
    <form className="popup__form" name="remove-card-form" id="remove-card-form" noValidate onSubmit={handleSubmit}>
      <button className="button popup__button" type="submit">Sim</button>
    </form>
  );
}
