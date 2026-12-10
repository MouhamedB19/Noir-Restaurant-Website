import '../styles/header.css'
import MenuBurger from './composants_reutilisables/MenuBurger.jsx'
import {useState} from 'react'
import logo from '../assets/icon_noir.svg'

function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [sectionActive, setSectionActive] = useState('Accueil');
  return (
    <>

      <header className="container">
        <img src={logo} alt="Logo du restaurant" className="logo" />
        <h1 className="title">
          NOIR RESTAURANT
          <h3>CUISINE CONTEMPORAINE</h3>
        </h1>
        <ul className="list-parts">
          <li className={sectionActive == 'Accueil' ? "chosen" : ""}><a href="#" onClick={()=>{setSectionActive('Accueil')}}>Accueil</a></li>
          <li className={sectionActive == 'Philosophie' ? "chosen" : ""}><a href="#philosophy" onClick={()=>{setSectionActive('Philosophie')}}>Philosophie</a></li>
          <li className={sectionActive == 'Créations' ? "chosen" : ""}><a href="#creations" onClick={()=>{setSectionActive('Créations')}}>Créations</a></li>
          <li className={sectionActive == 'Expériences' ? "chosen" : ""}><a href="#experiences" onClick={()=>{setSectionActive('Expériences')}}>Expériences</a></li>
          <li className={sectionActive == 'Reservations' ? "chosen" : ""}><a href="#reservation" onClick={()=>{setSectionActive('Reservations')}}>Reservations</a></li>
        </ul>
        <button className='btn-burger' onClick={()=> setMenuOuvert(menuOuvert => !menuOuvert)}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="30"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          >
            {!menuOuvert ? (
              <>
                <path d="M3 6H21" />
                <path d="M3 12H21" />
                <path d="M3 18H21" />
              </>
            ) : (
              <path
                d="M5 5L19 19M19 5L5 19"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            )}
          </svg>
        </button>
      </header>
      <MenuBurger menu={menuOuvert} setMenu={setMenuOuvert}/>
    </>
  )
}

export default Header;