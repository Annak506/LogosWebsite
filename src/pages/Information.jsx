import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import sheWritesImage from "../images/sheWrites.jpg";
import ink from "../images/ink.png";

export default function Information() {

  const location = useLocation();

useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.substring(1);
      const element = document.getElementById(targetId);

      if (element) {
        // Scrollen
        element.scrollIntoView({ behavior: "smooth" });

        // Highlight verwijderen van alle blokken
        document.querySelectorAll('.light-blue-block, .white-block').forEach(el =>
          el.classList.remove('highlight')
        );

        // Highlight toevoegen aan het geklikte blok
        element.classList.add('highlight');

       
      }
    }
    else {
    // Geen hash: verwijder alle highlights
    document.querySelectorAll('.light-blue-block, .white-block').forEach(el =>
      el.classList.remove('highlight')
    );
  }
  }, [location]);

  

  return (
    <div className="about-page-container">
      <div className="about-page-content">
        <h2>Een keuze uit diverse online cursussen</h2>
        <p>
          We bieden een breed scala aan individuele en op maat gemaakte
          schrijfcursussen.
          <br style={{ marginBottom: "5px" }} />
          <br style={{ marginBottom: "5px" }} />
          <span className="bullet-point">
          ✎ Wil je vooral de ambachtelijke kant van het schrijversvak leren?
            Dan is <strong>‘Schrijven als ambacht’ </strong>
            iets voor jou. <br />
          </span>
          <span className="bullet-point">
          ✎ Wil je jouw levensverhaal of dat van iemand anders schrijven? Denk dan eens aan de cursus  
            <strong> ‘Levensverhalen schrijven’</strong>.
          </span>
          <span className="bullet-point">
          ✎ Ben je een expat of reiziger die zijn ervaringen in het buitenland op een creatieve manier wil vastleggen? Ontdek dan onze module <strong>‘Creatief Schrijven voor Expats en Reizigers’</strong>.
          </span>
          <span className="bullet-point">
          ✎ Wil je leren schrijven voor kinderen van verschillende leeftijden, van babyboek tot jeugdroman, en ontdekken hoe je jouw verhaal afstemt op de belevingswereld van elke leeftijdsgroep? Kies dan voor <strong>  ‘Kinderverhalen Schrijven’ </strong>.
          </span>
          <span className="bullet-point">
            ✎ Wil je leren hoe je spanning opbouwt, onverwachte plotwendingen creëert en verhalen schrijft die je lezers tot het einde op het puntje van hun stoel houden? Kies dan voor <strong> ‘Thrillers & detectives schrijven’ </strong>.
          </span>
          <span className="bullet-point">
          ✎ Droom je ervan om theaterteksten te schrijven en wil je leren hoe je jouw creativiteit vertaalt naar het theater? Meld je aan voor <strong>‘Schrijf je eigen toneelstuk’ </strong>
          </span>
          <span className="bullet-point">
            ✎ Houd je van poëzie en wil je zelf ook graag (meer) gedichten schrijven, denk dan aan de cursus <strong>‘Poëzie’</strong>.
          </span>
            <span className="bullet-point">
            ✎ Ben je gefascineerd door de verhalen van Murakami, García Márquez en Isabel Allende, waarin magie en werkelijkheid naadloos in elkaar overvloeien? Wil je zelf ontdekken hoe je het buitengewone op een natuurlijke manier verweeft met het alledaagse? Schrijf je dan in voor de cursus <strong>'Magisch realistisch schrijven'</strong>       
               </span>

          <br style={{ marginBottom: "5px" }} />
          Neem gerust contact met ons op voor informatie.
          We helpen je met het uitkiezen van de cursus die bij jou past.
        </p>

        <div className="image-container">
          <img className="pen"
            src={ink}
            width="130px"
            alt="Hand die schrijft, symboliseert creativiteit en schrijfcursussen bij Logos Schrijven en Coaching."
          />
        </div>

{/*
      <div className = "nieuws">
          <p>
            <strong> 15 september 2024 - online flitsles ‘De eerste zin’
            </strong>
            <br style = {{ marginBottom: "5px"}} />
            Heb je zin om te schrijven, maar weet je niet goed waar je moet beginnen? Of wil je meer leren over hoe je jouw teksten een krachtige start kunt geven? Dan nodigen we je van harte uit voor onze Logos online flitsles ‘De eerste zin!’
            <br style = {{ marginBottom: "5px"}} />
            <br style = {{ marginBottom: "5px"}} />
            Datum:  
            <br style = {{ marginBottom: "5px"}} />Zondag 15 september 2024  
            <br style = {{ marginBottom: "5px"}} />Tijd:  16.00 - 17.00 uur  
            <br style = {{ marginBottom: "5px"}} />Kosten:  €22,50
            <br style = {{ marginBottom: "5px"}} /> <br style = {{ marginBottom: "5px"}} />
            Tijdens deze les gaan we het hebben over:
            <br style = {{ marginBottom: "5px"}} />
•⁠  ⁠Zin hebben in schrijven: hoe vind je de motivatie om te beginnen?
<br style = {{ marginBottom: "5px"}} />
•⁠  ⁠Zin geven aan schrijven: wat wil je met je tekst bereiken? <br style = {{ marginBottom: "5px"}} />
•⁠  ⁠Het schrijven van een pakkende beginzin: hoe grijp je de aandacht van je lezers vanaf de eerste regel?
<br style = {{ marginBottom: "5px"}} />  <br style = {{ marginBottom: "5px"}} />
De les is bedoeld voor iedereen die zijn schrijfvaardigheden wil verbeteren, of je nu een beginnende schrijver bent of al wat ervaring hebt. Doe mee en laat je inspireren!
Meld je aan door een e-mail te sturen naar schrijvenencoaching@gmail.com 
We hopen je op 15 september online te zien!
<br style = {{ marginBottom: "5px"}} /> <br style = {{ marginBottom: "5px"}} />
Met vriendelijke groet,  
Het Logos Team
          </p>
        </div> */}

{/*
        
        <div className="nieuws">
  <p> <strong>
    🎉Schrijf je in voor de maandelijkse masterclasses van Logos Schrijven en Coaching! ✍️
    </strong> </p>
  <p>
    Elke maand bieden wij een nieuwe, inspirerende online masterclass aan voor slechts €22,50 per les (1 uur via Zoom). Meld je aan voor losse lessen of kies voor 5 lessen en betaal slechts voor 4! 🖋️
  </p>
  <p>
    📅 Je kunt je op elk moment van het jaar aanmelden!
  </p>

    <details>
  <summary>Lees meer</summary>
  <p>
    Deze masterclasses zijn voor alle niveaus – of je nu net begint met schrijven of al een manuscript hebt klaarliggen, er is altijd ruimte om te groeien!
  </p>

  <p> <strong>
    Wat je kunt verwachten:</strong>
    <ul>
      <li>Personages (<em>januari</em>): Creëer onvergetelijke personages die de lezer niet loslaten! 🌟</li>
      <li>Liefdesverhalen (<em>februari</em>): Schrijf de mooiste liefdesverhalen die je hart doen smelten. 💖</li>
      <li>Thrillers en detectives schrijven (<em>maart</em>): Bouw spanning op en laat je lezers sidderen! 🔍</li>
      <li>Scenario schrijven (<em>april</em>): Maak je verhaal visueel met krachtige scripts. 🎬</li>
      <li>Poëzie (<em>mei</em>): Verwoord jouw emoties en gedachten in poëtische taal. ✨</li>
      <li>Kinderverhalen schrijven (<em>juni</em>): Schrijf voor de jonge lezers. 🧸</li>
      <li>Reisverhalen schrijven (<em>juli</em>): Deel je avonturen en breng de magie van verre landen tot leven. 🌍</li>
      <li>Polarsteps (ultrakort schrijven) (<em>augustus</em>): De kunst van het schrijven in een paar krachtige zinnen. ✈️</li>
      <li>Humor (<em>september</em>): Schrijven met humor om je lezers aan het lachen te maken! 😂</li>
      <li>Schrijven over rouw (<em>oktober</em>): Schrijf naar je toe, schrijf van je af en verwerk verlies. 💔</li>
      <li>Dialogen (<em>november</em>): Leer hoe je een goede, geloofwaardige dialoog schrijft! 🗣️</li>
      <li>Redigeren van je eigen verhaal (<em>december</em>): Maak je verhaal af met onze redigeer- en tipsessie! ✍️</li>
    </ul>
  </p>

  <p>
    Aanmelden: Stuur een mail naar <a href="mailto:schrijvenencoaching@gmail.com">schrijvenencoaching@gmail.com</a> om je plek te reserveren! 🌟
  </p>
  
  <p>
    Geef je schrijfvaardigheden een boost en hopelijk tot snel!
  </p>
  <p>
    <strong>Data op een rijtje (tussen 16.00-17.00):</strong>
    <ul>
      <li>26 januari: Personages</li>
      <li>23 februari: Liefdesverhalen</li>
      <li>30 maart: Thrillers en detectives schrijven</li>
      <li>27 april: Scenario schrijven</li>
      <li>25 mei: Poëzie</li>
      <li>29 juni: Kinderverhalen schrijven</li>
      <li>27 juli: Reisverhalen schrijven</li>
      <li>24 augustus: Polarsteps (ultrakort schrijven)</li>
      <li>28 september: Humor</li>
      <li>26 oktober: Schrijven over rouw</li>
      <li>30 november: Dialogen</li>
      <li>28 december: Redigeren van je eigen verhaal</li>
    </ul>

    Elke les is ook als online, individuele les te boeken.
  </p>
  </details>
</div>

*/}


        <div id="ambacht" className = "ambacht white-block">
        <p>
          <strong>Schrijven als ambacht </strong>
          <br style={{ marginBottom: "5px" }} />
          Deze training is voor iedereen die van taal houdt. Wil je graag een
          verhaal op papier zetten? Of ben je nieuwsgierig naar je
          schrijfvaardigheden en wil je ontdekken welke schrijfvorm het beste
          bij je past? In deze toegankelijke cursus ga je aan de slag met het
          ontwikkelen van je schrijfvaardigheden.
          <details>
            <summary>Lees meer</summary>
            Theoretische kennis wordt gecombineerd met praktische
            schrijfopdrachten, waarbij onderwerpen zoals personageopbouw,
            structuur, tijd- en tijdsverloop, vertelperspectief en dialogen
            behandeld worden. Deze training is ideaal als je het plezier in
            schrijven wilt ontdekken en je eigen unieke schrijfstijl wilt
            ontwikkelen. Tijdens elke bijeenkomst worden inspirerende oefeningen
            geboden, en wordt jouw geschreven werk besproken. Tevens is er de
            mogelijkheid om naast het schrijven van verhalen te experimenteren
            met dialogen, monologen, gedichten, liedteksten, scenarioschrijven
            en/of strips. Ontdek je
            schrijftalent en schrijf je in voor onze training ‘Schrijven als
            ambacht’.
          </details>
        </p>
        </div>

        <div id="persoonlijk" className="persoonlijk light-blue-block" >
        <p>
          <strong> Levensverhalen schrijven </strong> 
          <br style={{ marginBottom: "5px" }} />
          Het opschrijven van jouw levensverhalen helpt je om herinneringen te bewaren, betekenis te geven aan ervaringen en iets waardevols na te laten. Je zet jouw persoonlijke geschiedenis op papier, voor jezelf én eventueel voor anderen, zoals kinderen, kleinkinderen of een breder publiek
          <details>
            <summary>Lees meer</summary>
            Leven is loslaten en vasthouden. Loslaten van onvervulde dromen en ambities, gemiste kansen, verbroken relaties en afgesloten levensfasen. Tegelijkertijd is leven ook vasthouden aan mooie herinneringen, aan alles wat van waarde is, aan liefdevolle relaties en aan het besef dat elke levensfase haar eigen bijzondere momenten kent.
In de online cursus Levensverhalen schrijven ga je op een persoonlijke en creatieve manier met deze thema’s aan de slag.
Onder deskundige begeleiding krijg je praktische handvatten aangereikt om herinneringen om te zetten in aansprekende verhalen. Je leert hoe je structuur aanbrengt, hoe je jouw eigen schrijfstijl ontwikkelt en hoe je met plezier en vertrouwen schrijft.

Je kunt ervoor kiezen om je hele levensverhaal te verkennen, maar ook om te focussen op een specifiek thema, een bijzondere periode of een gebeurtenis die voor jou betekenisvol is.

Ieder mens draagt een schat aan verhalen in zich. In deze cursus ontdek je hoe je die verhalen tot leven brengt en vastlegt – op een manier die recht doet aan jouw unieke ervaringen.

            <br style={{ marginBottom: "5px" }} />
          </details>
        </p>
        </div>

       {/* } <div id="schrijftherapie" className="schrijftherapie white-block ">
        <p>
          <strong> Schrijftherapie en empowerment</strong>
          <br style={{ marginBottom: "5px" }} />
          Ontdek de kracht van schrijven als middel tot verwerking en
          persoonlijke ontwikkeling. Bij deze cursus ligt de focus op het
          gebruik van schrijven als therapeutisch instrument, waarbij het
          schrijven zelf niet het doel is, maar het middel.
          <details>
            <summary>Lees meer</summary>
            Logos hanteert een socratische therapievorm, waarbij de coach geen
            kant-en-klare adviezen geeft, maar juist vragen stelt om jouw eigen
            inzichten en antwoorden naar boven te laten komen. Je kunt
            vertrouwen op jouw ervaringskennis, als waardevolle bron bij het
            schrijven van teksten.
          </details>
        </p>
        </div> */}

         <div id="magischrealisme" className = "magischrealisme white-block">
        <p>
          <strong>Magisch Realisme </strong>
          <br style={{ marginBottom: "5px" }} />
Wat als een huis herinneringen bewaart, de tijd plotseling stilstaat of een alledaagse gebeurtenis een magische wending krijgt?

In deze online schrijfcursus ontdek je de betoverende wereld van het magisch realisme. Je leert hoe je het gewone bijzonder maakt en het onmogelijke vanzelfsprekend laat lijken.
          <details>
            <summary>Lees meer</summary>
Met verrassende schrijfopdrachten verken je de kracht van verbeelding, symboliek, dromen en mysterie. Je leert sfeervolle verhalen schrijven waarin het wonderlijke op een vanzelfsprekende manier deel uitmaakt van het dagelijks leven.
Deze cursus nodigt je uit om met andere ogen naar de wereld te kijken.
Want soms schuilt de grootste magie in het alledaagse          </details>
        </p>
        </div>


        <div id="expats" className = "expats light-blue-block">
        <p>
          <strong>Creatief schrijven voor expats en reizigers </strong>
          <br style={{ marginBottom: "5px" }} />
          Deze online cursus is speciaal ontworpen voor expats en reizigers die hun ervaringen in het buitenland op een creatieve manier willen vastleggen. Je leert hoe je levendige beschrijvingen maakt van nieuwe omgevingen, authentieke personages creëert gebaseerd op de mensen die je ontmoet, en hoe je culturele misverstanden en clashes kunt omzetten in boeiende verhalen.
          <details>
            <summary>Lees meer</summary>
            Daarnaast besteden we aandacht aan de unieke uitdagingen die het leven als expat met zich meebrengt, zoals het vertalen van culturele nuances en het vinden van je plaats in een nieuwe omgeving. Deze cursus helpt je om jouw unieke perspectieven en verhalen te verkennen en uit te drukken. <br></br> Je wordt aangemoedigd om diep in een nieuwe cultuur te duiken en de verschillende aspecten daarvan te onderzoeken en te beschrijven.



Of je nu schrijft om herinneringen vast te leggen, anderen te inspireren met je verhalen, of om simpelweg je ervaringen te verwerken, deze cursus geeft je de tools om je reisverhalen tot leven te brengen.
          </details>
        </p>
        </div>

           <div id="kinderen" className = "kinderen white-block">
        <p>
          <strong>Kinderverhalen schrijven </strong>
          <br style={{ marginBottom: "5px" }} />
          Wil je leren hoe je kinderen kunt betoveren met fantasierijke en aansprekende verhalen? In deze cursus ontdek je de bouwstenen van het schrijven van kinderverhalen en ontwikkel je jouw eigen schrijfstem voor alles van vrolijke baby- en peuterverhalen tot sprankelende kleuterverhalen en meeslepende jeugdromans.
          <details>
            <summary>Lees meer</summary>
            In de online cursus Kinderverhalen Schrijven verdiep je je in het schrijven voor jonge lezers. Je ontdekt wat klank, ritme en rijm doen met een tekst, leert hoe je onvergetelijke jeugdromanpersonages creëert en duikt in de magische en fantasierijke wereld van het kind.
In deze lessen maak je kennis met verschillende leeftijdscategorieën en onderzoek je welke soorten verhalen voor elke doelgroep aantrekkelijk zijn. Zo ontwikkel je stap voor stap jouw eigen manier van schrijven voor deze jonge doelgroep.
          </details>
        </p>
        </div>


          <div id="thrillers" className = "thrillers light-blue-block ">
        <p>
          <strong>Thrillers & detectives schrijven, de kunst van een spannend verhaal. </strong>
          <br style={{ marginBottom: "5px" }} />
         Hoe bouw je spanning op? Hoe creëer je personages die de lezer blijven boeien? Hoe creëer je verwachtingen, geheimen en onverwachte wendingen? En hoe zorg je ervoor dat je lezer, ook al is het allang bedtijd, tóch nog die volgende bladzijde wil omslaan?
Tijdens deze schrijfcursus duiken we in de fascinerende wereld van thrillers en detectives. Want wat maakt een verhaal eigenlijk spannend? En welke schrijftechnieken kun je inzetten om die spanning op te bouwen en vast te houden?

          <details>
            <summary>Lees meer</summary>
Aan de hand van inspirerende en ambachtelijke schrijfoefeningen gaan we aan de slag met personages en hun motieven, perspectief, dialogen en het ontwikkelen van een spannende plot. We besteden aandacht aan onverwachte plotwendingen, cliffhangers en red herrings (valse aanwijzingen waarmee je de lezer op het verkeerde been zet). Je ontdekt hoe je informatie zorgvuldig doseert, nieuwsgierigheid wekt en de spanning steeds verder opvoert.
          </details>
        </p>
        </div>




        <div id="theater" className="theater white-block">
  
    <strong>Schrijf je eigen toneelstuk</strong>
    <br style={{ marginBottom: "5px" }} />
    Bij Logos Schrijven & Training geloven we dat schrijven een ambacht is: een vaardigheid die je kunt ontwikkelen, verfijnen en eigen maken. Onze populaire module Schrijven als Ambacht heeft nu een gloednieuwe variant: Schrijven als Ambacht - Theater.

    In deze cursus duiken we samen in de wereld van het theater. Je leert stap voor stap hoe je een theaterstuk kunt schrijven, waarbij de ambachtelijke aspecten van dit bijzondere genre centraal staan.
  <details>
    <summary>Lees meer</summary>
    <p>Onder begeleiding van onze ervaren schrijfdocent en theatermaker werk je aan:</p>
    <ul>
      <li>Structuur: Hoe bouw je een theaterstuk op dat het publiek van begin tot eind boeit?</li>
      <li>Personages: Hoe creëer je gelaagde, geloofwaardige personages die het verhaal dragen?</li>
      <li>Dialogen: Hoe schrijf je krachtige dialogen die levensecht klinken en emoties oproepen?</li>
      <li>Treatment: Hoe vertaal je jouw ideeën naar een heldere, gestructureerde blauwdruk?</li>
    </ul>
    <p>
      Maar dat is nog niet alles. Tijdens de cursus onderzoeken we ook wat jíj met jouw theatertekst wilt vertellen. Welke boodschap wil je overbrengen? Wat wil je het publiek laten voelen, denken of ervaren? Samen zoeken we naar jouw unieke stem als theaterauteur.
    </p>
    <p>
      <strong>Voor wie?</strong><br />
      Deze cursus is perfect voor iedereen die de ambitie heeft om theaterteksten te schrijven, of je nu al ervaring hebt of net begint. Of je nu droomt van een intiem kamerstuk of een grootse productie, bij ons leg je de basis voor een theatertekst die impact maakt.
    </p>
    <p>
      Ben jij klaar om jouw verhaal op het toneel tot leven te brengen? Meld je aan voor Schrijven als Ambacht - Theater en ontdek de kunst van het theaterschrijven.
    </p>
  </details>
</div>


  <div id="poezie" className = "poezie light-blue-block ">
        <p>
          <strong> Poëzie </strong>
          <br style={{ marginBottom: "5px" }} />
Ontdek de kunst van het dichten

Poëzie begint met aandacht. Voor woorden, klanken, beelden en de wereld om je heen. Maar een goed gedicht vraagt ook om vakmanschap: om kiezen, schrappen, schaven en opnieuw beginnen.

In deze inspirerende online schrijfcursus ontdek je hoe je met taal, ritme, klank en beeldspraak een gedicht tot leven brengt.
          <details>
            <summary>Lees meer</summary>
Met verrassende schrijfopdrachten verken je zowel vaste dichtvormen als het vrije vers. Je schrijft gedichten rond uiteenlopende thema’s en ontdekt hoe vorm en inhoud elkaar kunnen versterken.

Je leert ambachtelijk werken aan je poëzie: van de eerste ingeving tot een zorgvuldig opgebouwd en afgewerkt gedicht. Daarbij ontwikkel je stap voor stap je eigen poëtische stem.

Of je nu voor het eerst een gedicht schrijft of al langer dicht, deze cursus biedt inspiratie, uitdaging en verdieping.

Een gedicht begint met verwondering en krijgt vorm door aandacht voor taal.
          </details>
        </p>
        </div>







      </div>
      <div className="about-page-cta">
        <h2 style={{ paddingBottom: 0 }}>
          Praktische informatie 
        </h2>
        <h3>
          Elke individuele cursus bestaat uit tien lessen en kost € 695. Per les is er een online bijeenkomst van 45 minuten en wordt er 15 minuten besteed aan het lezen van je schrijfopdrachten en het geven van persoonlijke feedback. Het is ook mogelijk om losse lessen te boeken voor € 75 per les.
        </h3>
        <h4 class="vragen">
          Voor vragen en aanmelden, email ons en we nemen snel contact met je
          op: schrijvenencoaching@gmail.com
        </h4>
        <h4> Tot ziens bij Logos! Anna en Hetty </h4>
      </div>
    </div>
  );
}
    
