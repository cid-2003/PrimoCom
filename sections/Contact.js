import React, { useState } from "react";
import { Title, TitleSm } from "../components/common/Title";
import { FiHeadphones, FiHelpCircle } from "react-icons/fi";
import { IoLocateOutline } from "react-icons/io5";
import { BsFacebook,BsInstagram,BsLinkedin,BsWhatsapp,} from "react-icons/bs";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Remplacez ces valeurs par les vôtres depuis EmailJS
  const SERVICE_ID = 'smtp.hostinger.com';
  const TEMPLATE_ID = 'template_0mnz9ee';
  const PUBLIC_KEY = 'MYVFEi0WU-VLAMQ6Z';

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus('Envoi en cours...');

    // Préparer les données pour EmailJS
    const templateParams = {
      from_name: form.name,    // Correspond à {{from_name}} dans le template
      from_email: form.email,  // Correspond à {{from_email}} dans le template
      message: form.message    // Correspond à {{message}} dans le template
    };

    try {
      const result = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      console.log('Email envoyé avec succès:', result.text);
      setStatus('Message envoyé avec succès !');
      
      // Réinitialiser le formulaire
      setForm({
        name: '',
        email: '',
        message: ''
      });
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error.text);
      setStatus('Erreur lors de l\'envoi. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section className="bg-top contact">
        <div className="container">
          <div className="heading-title">
            <TitleSm title="CONTACT" />
            <br />
            <Title title="Laissez nous un message" className="title-bg" />
          </div>

          <div className="content flex1">
            {/* --- Partie gauche --- */}
            <div className="left w-30">
              <div className="contact-details">
                <div className="box">
                  <FiHeadphones size={30} className="icons" />
                  <h3>+229 01 54 28 28 02</h3>
                  <span>Disponible Lundi - Samedi 9h - 18h</span>
                </div>

                <div className="box">
                  <IoLocateOutline size={30} className="icons" />
                  <h3>Cotonou</h3>
                  <span>Aibatin, Houehiyo C/1556</span>
                </div>

                <div className="box">
                  <FiHelpCircle size={30} className="icons" />
                  <h3>agence@primocom.net</h3>
                  <span>Laissez nous un message</span>
                </div>
              </div>

              <ul className="flex gap-4">
                <li className="icon">
                  <a
                    href="https://www.facebook.com/profile.php?id=61554914385517&mibextid=wwXIfr&mibextid=wwXIfr"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BsFacebook size={25} />
                  </a>
                </li>
                <li className="icon">
                  <a
                    href="https://wa.me/message/R7TTRROWQW6KC1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BsWhatsapp size={25} />
                  </a>
                </li>
                <li className="icon">
                  <a
                    href="https://www.instagram.com/agence_primocom"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BsInstagram size={25} />
                  </a>
                </li>
                <li className="icon">
                  <a
                    href="https://primocom.net/services/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BsLinkedin size={25} />
                  </a>
                </li>
              </ul>
            </div>

            {/* --- Partie droite --- */}
            <div className="right w-70">
              <TitleSm title="Parlons de votre projet" />
              <p className="desc-p">
                Un projet en tête ou besoin d&apos;un conseil d&apos;expert ? Nous sommes là
                pour vous accompagner ! Contactez notre équipe pour une
                consultation personnalisée et transformez vos idées en réalité.
              </p>

              {/* Formulaire dynamique */}
              <form onSubmit={handleSubmit}>
                <div className="grid-2">
                  <div className="inputs">
                    <span>Nom et Prénom</span>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="inputs">
                    <span>Email</span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="inputs">
                  <span>Message</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows="10"
                    required
                  />
                </div>
                <button className="button-primary" type="submit">
                  {isLoading ? 'Envoi...' : 'Envoyer'}
                </button>
                {status && <p>{status}</p>}
              </form>
            </div>
          </div>
        </div>
      </section>
      <br/>
      <br/>
    </>
  );
};

export default Contact;
