import Link from "next/link";
import React, { useEffect, useState } from "react";
import { TitleLogo } from "./Title";
import { useRouter } from "next/router";
import { AiOutlineClose } from "react-icons/ai";
import { RiMenu4Line } from "react-icons/ri";
import WhatsappButton from "./WhatsappButton";

const Header = () => {
  const [activeLink, setActiveLink] = useState("")
  const [open, setOpen] = useState(false)

  const router = useRouter()
  useEffect(() =>{
    setActiveLink(router.pathname)
  },[router.pathname])
  return (
    <>
      <header>
        <div className="container">
          <div className="logo">
            <Link href="/" className="">
              <TitleLogo title="Com" caption="Primo" className="logomin" />
            </Link>
          </div>
          <nav className={open ? "openMenu": "closeMenu"} onClick={() =>setOpen(null)}>
            <Link href="/" className={activeLink === "/" ? "activeLink" : "none"}>Accueil</Link>
            <Link href="/agency" className={activeLink === "/agency" ? "activeLink" : "none"}>Agence</Link>
            <Link href="/team" className={activeLink === "/team" ? "activeLink" : "none"}>Team</Link>
            <Link href="/services" className={activeLink === "/services" ? "activeLink" : "none"}>Services</Link>
            <Link href="/showcase" className={activeLink === "/showcase" ? "activeLink" : "none"}>Projets</Link>
            <Link href="/blogs" className={activeLink === "/blogs" ? "activeLink" : "none"}>Blog</Link>
            <Link href="/contact" className={activeLink === "/contact" ? "activeLink" : "none"}>Contact</Link>
            <WhatsappButton />
          </nav>
          <button className='menuControl' onClick={() => setOpen(!open)}>{open ? <AiOutlineClose size={25} /> : <RiMenu4Line size={25} />}</button>
        </div>
      </header>
    </>
  );
};

export default Header;
