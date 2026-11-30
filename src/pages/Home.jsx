import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  useEffect(() => {
    document.body.style.backgroundColor = "rgb(234, 197, 150)";
    return () => {
      document.body.style.backgroundColor = "#FFF7ED"; 
    };
  }, []);

  return (
    <div>
    <div className="home-container">
      <h1>Welkom bij Logos Schrijven en Coaching</h1>
      <p>
       Wij bieden ambachtelijke, individuele schrijflessen en schrijfcoaching op maat. Voor iedereen die zijn techniek wil aanscherpen, een project wil vormgeven of via schrijven verdieping zoekt.
      </p>
      <Link to="information" title="Ontdek onze diverse schrijfcursussen en coachingstrajecten, online en in Amsterdam">
        Vind jouw cursus
      </Link>
    </div>

    <div className="quote-container">
      <div className="quote">  <p> De lessen hebben me zowel als schrijver en als persoon laten groeien. Mijn schrijfvaardigheden zijn naar een hoger niveau getild en ik heb meer zelfvertrouwen en plezier gekregen in het schrijven. Heel inspirerend!  <p className="names"> - Tiny, 44, Utrecht </p> </p> </div>
     <div className = "quote"> <p> Ik kwam hier om beter te leren schrijven, maar vertrok met zoveel meer. Ik weet nu welke verhalen ik wil vertellen, en welke stappen ik moet nemen om ze op papier te zetten. Mijn personages zijn tot leven gekomen en de structuur staat als een huis. Dank Hetty en Anna!  <p className="names"> - Elise, 32, Bonaire </p> </p> </div>
    </div>

    </div>
  );
}
