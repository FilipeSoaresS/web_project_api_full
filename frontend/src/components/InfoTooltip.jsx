function InfoTooltip({ isSuccess, onClose }) {
  const title = isSuccess ? "Vitória!" : "Algo deu errado! Tente novamente.";
  const message = isSuccess
    ? "Você se registrou com sucesso."
    : "Não foi possível concluir seu cadastro.";

  return (
    <div className="info-tooltip" role="presentation" onClick={onClose}>
      <div
        className="info-tooltip__content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="info-tooltip-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="info-tooltip__close"
          type="button"
          aria-label="Fechar janela"
          onClick={onClose}
        />
        <span className={`info-tooltip__icon ${isSuccess ? "info-tooltip__icon_success" : "info-tooltip__icon_error"}`} aria-hidden="true">
          {isSuccess ? "✓" : "×"}
        </span>
        <h2 className="info-tooltip__title" id="info-tooltip-title">{title}</h2>
        <p className="info-tooltip__message">{message}</p>
      </div>
    </div>
  );
}

export default InfoTooltip;
