import BlobCursor from './components/BlobCursor.jsx'
import Hero from './components/Hero.jsx'
import Spec from './components/Spec.jsx'
import DotField from './components/DotField.jsx'
import TypoVivante from './components/TypoVivante.jsx'
import SpotlightCards from './components/SpotlightCards.jsx'
import TiltCard from './components/TiltCard.jsx'
import Buttons from './components/Buttons.jsx'
import Marquee from './components/Marquee.jsx'
import Meteors from './components/Meteors.jsx'
import Orbits from './components/Orbits.jsx'
import MagnetLines from './components/MagnetLines.jsx'
import Dock from './components/Dock.jsx'

export default function App() {
  return (
    <>
      <BlobCursor />
      <Hero />

      <Spec
        idx="SPEC-01"
        label="champ de points réactif"
        title="Dot Field"
        note={
          <>
            Une grille de particules qui respire toute seule, et qui fuit le curseur.{' '}
            <kbd>bouge la souris</kbd> dans le cadre.
          </>
        }
      >
        <DotField />
      </Spec>

      <Spec
        idx="SPEC-02"
        label="cinq traitements du texte"
        title="Typo vivante"
        note={
          <>
            Le texte comme matière animée : reflets, dégradés qui coulent, vagues, machine à
            écrire, et un scramble à <kbd>survoler</kbd>.
          </>
        }
      >
        <TypoVivante />
      </Spec>

      <Spec
        idx="SPEC-03"
        label="lumière qui suit le curseur"
        title="Cartes spotlight"
        note={
          <>
            La bordure et l'intérieur s'éclairent là où passe la souris — un dégradé radial
            accroché à <kbd>--mx / --my</kbd>.
          </>
        }
      >
        <SpotlightCards />
      </Spec>

      <Spec
        idx="SPEC-04"
        label="perspective + parallaxe interne"
        title="Carte tilt 3D"
        note={
          <>
            La carte pivote vers le curseur, son contenu flotte sur des plans{' '}
            <kbd>translateZ</kbd> distincts, et un reflet glisse dessus.
          </>
        }
      >
        <TiltCard />
      </Spec>

      <Spec
        idx="SPEC-05"
        label="quatre micro-interactions"
        title="Boutons augmentés"
        note={
          <>
            Shimmer permanent, faisceau qui tourne dans la bordure, aimantation vers le curseur,
            halo néon. <kbd>survole-les</kbd>.
          </>
        }
      >
        <Buttons />
      </Spec>

      <Spec
        idx="SPEC-06"
        label="défilement infini croisé"
        title="Marquee"
        note={
          <>
            Deux rangées en sens opposés, fondu sur les bords via <kbd>mask-image</kbd>, pause au
            survol.
          </>
        }
      >
        <Marquee />
      </Spec>

      <Spec
        idx="SPEC-07"
        label="pluie d'étoiles filantes"
        title="Météores"
        note="Des traînées générées avec délais et vitesses aléatoires, sur un ciel d'étoiles qui scintillent."
      >
        <Meteors />
      </Spec>

      <Spec
        idx="SPEC-08"
        label="satellites en rotation contrariée"
        title="Orbites"
        note="Chaque anneau tourne, chaque satellite contre-tourne à la même vitesse pour rester droit. Zéro JavaScript ici — que du CSS."
      >
        <Orbits />
      </Spec>

      <Spec
        idx="SPEC-09"
        label="boussoles en grille"
        title="Magnet Lines"
        note={
          <>
            Chaque trait s'oriente vers le curseur comme une aiguille aimantée, avec un peu
            d'inertie. <kbd>traverse le cadre</kbd>.
          </>
        }
      >
        <MagnetLines />
      </Spec>

      <Spec
        idx="SPEC-10"
        label="agrandissement gaussien"
        title="Dock façon macOS"
        note="La taille de chaque icône suit une courbe en cloche centrée sur le curseur — l'effet de loupe du Dock, reconstruit à la main."
      >
        <Dock />
      </Spec>

      <footer>
        <p className="sig">
          LABO MOTION · <b>12 SPÉCIMENS</b> · REACT + VITE · INSPIRÉ DE REACT BITS (MIT)
        </p>
      </footer>
    </>
  )
}
