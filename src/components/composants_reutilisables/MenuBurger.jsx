import '../../styles/menuburger.css'
import { useState } from 'react'
function MenuBurger({menu,setMenu})
{
    const [sectionActive, setSectionActive] = useState('Accueil');
    return(
        <>
            {menu &&
                (<div className="burger-container animation-bottom">
                    <div className="burger-content">
                        <ul className="nav-list">
                            <li className={sectionActive == 'Accueil' ? "chosen" : ""}><a href="#" onClick={()=>{setSectionActive('Accueil')}}>Accueil</a></li>
                            <li className={sectionActive == 'Philosophie' ? "chosen" : ""}><a href="#philosophy" onClick={()=>{setSectionActive('Philosophie'); setMenu(false)}}>Philosophie</a></li>
                            <li className={sectionActive == 'Créations' ? "chosen" : ""}><a href="#creations" onClick={()=>{setSectionActive('Créations'); setMenu(false)}}>Créations</a></li>
                            <li className={sectionActive == 'Expériences' ? "chosen" : ""}><a href="#experiences" onClick={()=>{setSectionActive('Expériences'); setMenu(false)}}>Expériences</a></li>
                            <li className={sectionActive == 'Reservations' ? "chosen" : ""}><a href="#reservation" onClick={()=>{setSectionActive('Reservations'); setMenu(false)}}>Reservations</a></li>
                        </ul>
                    </div>
                </div>)
            }
            
        </>
    );
}

export default MenuBurger;