import React from "react";
import { TitleLogo } from "./Title";
import Link from "next/link";
import { BsFacebook, BsWhatsapp } from "react-icons/bs";
import { AiFillInstagram, AiFillMail } from "react-icons/ai";
import WhatsappButton from "./WhatsappButton";
import Image from "next/image";

const Footer = () => {
  return (
    <>
      <footer>
        <div className="container"  style={{
                  transform: "translateY(-50px)",
                }}>
          <div className="grid-4">
            <div className="logo">
              <Image
                src="/images/logo.png"
                alt="img"
                width={270}
                height={260}
                style={{
                  transform: "translateX(-70px)",
                  display: "flex",
                  alignItems: "center",
                }}
              />
            </div>

            <div className="com">
              <ul>
                <h3>COMPAGNIE</h3>

                <li>
                  <Link href="/">À propos</Link>
                </li>
                <li>
                  <Link href="/">Notre équipe</Link>
                </li>
                <li>
                  <Link href="/">Nos Projets</Link>
                </li>
                <li>
                  <Link href="/">Notre Blog</Link>
                </li>
                <li>
                  <Link href="/">Contact</Link>
                </li>
              </ul>
            </div>

            <div className="ser">
              <ul>
                <h3>SERVICES</h3>

                <li>
                  <Link href="/">Audit & Stratégie de communication</Link>
                </li>
                <li>
                  <Link href="/">Branding & Création d/identité</Link>
                </li>
                <li>
                  <Link href="/">Gestion des réseaux sociaux</Link>
                </li>
                <li>
                  <Link href="/">Production audiovisuelle</Link>
                </li>
                <li>
                  <Link href="/">Création de sites web</Link>
                </li>
                <li>
                  <Link href="/">Personal Branding</Link>
                </li>
              </ul>
            </div>

            <div className="con">
              <ul>
                <h3>CONNECT</h3>
                <div className="connect">
                  <li>
                    <a
                      href="https://www.facebook.com/profile.php?id=61554914385517"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <BsFacebook size={25} />
                    </a>
                  </li>{" "}
                  <li>
                    <a
                      href="https://www.instagram.com/agence_primocom"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <AiFillInstagram size={25} />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://wa.me/2290154282802?text=Bonjour,%20nous%20sommes%20Primocom,%20en%20quoi%20pouvons-nous%20vous%20aider%20?"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <BsWhatsapp size={25} />
                    </a>
                  </li>
                  <li>
                    <a href="mailto:agence@primocom.net">
                      <AiFillMail size={25} />
                    </a>
                  </li>
                </div>
              </ul>
            </div>
          </div>
          <div className="legal connect py">
            <div className="text">
              <span>© 2025 . ALL RIGHTS RESERVED</span>
            </div>
            <div className="connect">
              <span>PrimoCom</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
