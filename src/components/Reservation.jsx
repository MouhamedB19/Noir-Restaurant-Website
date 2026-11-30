import ReservationImage from '../assets/reservation_image.png'

import BoutonDore from './composants_reutilisables/BoutonDore'
import Temps from './fonctions_utilitaires/Temps.jsx'

import useReveal from './fonctions_utilitaires/useReveal.js'
import useLoaded from './fonctions_utilitaires/useLoaded.js'
import TitreSection from './composants_reutilisables/TitreSection'
import Input from './composants_reutilisables/Input'
import ModalReservation from './composants_reutilisables/Modals/ModalReservation'
import {useState} from 'react'

import '../styles/reservation.css'


function handleReservation(event){
    event.preventDefault();
    setOuvert(true);
}

function Reservation()
{
    const [ouvert,setOuvert] = useState(false);
    const [imageRef, imageVisible] = useReveal();
    const imageChargee = useLoaded(ReservationImage);
    const [formRef, formVisible] = useReveal();
    const listeInfosInputs = [
        {labelInput: "Date de réservation", name: "date_reservation", type: "date", valeurMin: null,valeurMax: null},                

        {labelInput: "Nombre de convives", name: "nombre_convives", type: "number", valeurMin: 1,valeurMax: 20},

        {labelInput: "Heure de réservation", name: "heure_reservation", type: "time", valeurMin: null,valeurMax: null}
    ];
    const listeInputs = [];
    for(let i = 0;i < listeInfosInputs.length;i++)
    {
        listeInputs.push(
            <Input key={i} 
            labelInput={listeInfosInputs[i].labelInput} 
            nameInput={listeInfosInputs[i].name} 
            typeInput={listeInfosInputs[i].type}
            valeurMin={listeInfosInputs[i].valeurMin}
            valeurMax={listeInfosInputs[i].valeurMax}
            />
        );
    }

    return(
        <>
            <section className="reservations">
                <div className={`image-part ${imageVisible && imageChargee ? "animation-left" : ""}`} ref={imageRef}>
                    <img src={ReservationImage} alt=""/>
                </div>
                <div className={`reservation-part ${formVisible ? "animation-right" : ""}`} ref={formRef}>
                    <div className="box-introduction">
                        <TitreSection titre="Réservations" numero={4} sousTitre="Votre table vous attend. Une expérience pensée dans les moindres détails, à découvrir le temps d'un dîner." />
                    </div>
                    <div className="box-reservation">
                        <h3>Réserver une table</h3>
                        <form className="form-reservation" onSubmit={(event)=>{
                            event.preventDefault();
                            setOuvert(true);
                        }}>
                            <div className="infos-input">
                                {listeInputs}
                                <div className="input-item">                  
                                    <label htmlFor="occasion">Occasion</label> <br />
                                    <select name="occasions" className="champ-reservation">
                                        <option value="">Choisir</option>
                                        <option value="anniversaire">Anniversaire</option>
                                        <option value="mariage">Mariage</option>
                                        <option value="reunion">Réunion</option>
                                        <option value="autre">Autre</option>
                                    </select>
                                </div>
                            </div>
                            <BoutonDore texte="Réserver" />
                        </form>
                    </div>
                </div>
                <ModalReservation estOuvert={ouvert} onClose={()=>{setOuvert(false)}}/>
            </section>
        </>
    );
}

export default Reservation
