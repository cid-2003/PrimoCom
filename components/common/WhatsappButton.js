import React from "react";

const WhatsappButton = ({
  phone = "2290154282802", // numéro par défaut
  message = "Bonjour, nous sommes Primocom, en quoi pouvons-nous vous aider ?",
  className = "button-primary",
  children = "Contacte nous",
}) => {
  // Encode le message pour l'URL
  const encodedMessage = encodeURIComponent(message);

  const handleClick = () => {
    const url = `https://wa.me/${phone}?text=${encodedMessage}`;
    window.open(url, "_blank");
  };

  return (
    <button className={className} onClick={handleClick}>
      {children}
    </button>
  );
};

export default WhatsappButton;
