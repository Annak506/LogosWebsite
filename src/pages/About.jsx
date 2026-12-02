import React from "react"
import hettyImage from "../images/hetty.jpg";
import annaImage from "../images/anna.jpg";

import { Link } from "react-router-dom"

export default function About() {

  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

    return (
      <div className="about-page-container">
        <img
          src={hettyImage}
          className="about-hetty-image with-image-border"
          alt="Hetty Kleinloog - Schrijver en Schrijfdocent"
        />
        <img
          src={annaImage}
          className="about-anna-image with-image-border"
          alt="Anna Kleinloog - Psycholoog en Schrijfcoach"
        />
        <div className="about-page-content">
          <h2>Over ons</h2>
          <p>
            Achter Logos Schrijven & Coaching schuilt een duo dat zich richt op
            het bevorderen van welzijn door middel van schrijven.{" "}
            <strong> Hetty Kleinloog </strong> (1958) met meer dan 25 jaar ervaring als auteur en schrijfdocent bij o.a. de Schrijversacademie, de Volksuniversiteit en diverse (theater)opleidingen, heeft vanuit haar rol als begeleider van talloze cursisten kunnen ervaren dat creatief schrijven iets is dat iedereen kan leren. Als auteur heeft zij meerdere boeken op haar naam staan. In februari 2027 verschijnt haar tiende boek, <em>Moord in de Amazone</em>. In de schrijfbegeleiding die zij geeft richt zij zich op de ambachtelijke kant van het schrijversvak en ondersteunt zij de cursisten in het vormgeven van verhalen die raken.


          </p>
          <p>
            Naast Hetty staat <strong> Anna Kleinloog </strong> (1993), opgeleid als psycholoog en orthopedagoog. Ze heeft haar expertise onder meer ingezet in de ggz en de verslavingszorg, waar schrijven als therapeutisch middel werd gebruikt. Haar achtergrond in de psychologie combineert ze met haar passie voor schrijven. Zo studeerde ze aan de Schrijversacademie en volgde ze diverse internationale schrijfcursussen. Anna heeft in Engeland, Schotland, Canada, Turkije en Algerije gewoond en blogde over haar reizen en ervaringen in het buitenland. Daarnaast is ze auteur van het kinderboek <em>Jacob en de magische olifant</em>.
          </p>
          <p>

            <p>
  Benieuwd naar wat wij zelf schrijven? Ontdek onze romans,
  kinderboeken en andere publicaties op{" "}
  <Link
    to="/boeken"
    onClick={scrollToTop}
    className="books-link"
  >
    onze boekenpagina.
  </Link>
</p>

            <em>
              Contactgegevens
            </em>
            <br></br>
            E-mail: schrijvenencoaching@gmail.com<br></br>
            [◉°] <a href="https://www.instagram.com/schrijvenencoaching" target="_blank" className="no-colour-link">schrijvenencoaching </a>
          </p>
        </div>
        <div className="about-page-cta">
          <h2>
            We bieden een breed scala aan individuele en op maat gemaakte online
            schrijfcursussen.
          </h2>
          <Link
            className="link-button"
            to="/information"
            onClick={scrollToTop}
            title="Ontdek ons aanbod van individuele en op maat gemaakte online schrijfcursussen en coachingstrajecten"
          >
            Vind jouw cursus
          </Link>
        </div>
      </div>
    );
}