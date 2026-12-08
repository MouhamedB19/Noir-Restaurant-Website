import ReservationImage from '../assets/reservation_image.png'

import BoutonDore from './composants_reutilisables/BoutonDore'
import Temps from './fonctions_utilitaires/Temps.jsx'

import useReveal from './fonctions_utilitaires/useReveal.js'
import useLoaded from './fonctions_utilitaires/useLoaded.js'
import valideReservation from './fonctions_utilitaires/valideReservation.js'

import TitreSection from './composants_reutilisables/TitreSection'
import Input from './composants_reutilisables/Input'
import ModalReservation from './composants_reutilisables/Modals/ModalReservation'
import {useState} from 'react'

import '../styles/reservation.css'



function Reservation()
{
    const [ouvert,setOuvert] = useState(false);
    const [dateReservation, setDate] = useState("");
    const [heureReservation, setHeure] = useState("");
    const [nombreConvives, setNombreConvives] = useState(1);

    const [imageRef, imageVisible] = useReveal();
    const imageChargee = useLoaded(ReservationImage);
    const [formRef, formVisible] = useReveal();

    const dateActuelle = Temps.DateAujourdhui();
    const nombreConvivesMinimum = 1;
    const nombreConvivesMaximum = 20;
    const heureMinimum = "19:00";
    const heureMaximum = "22:00";

    const listeInfosInputs = [
        {labelInput: "Date de réservation", name: "date_reservation", type: "date", valeur: dateReservation, fctChange: (e)=>{setDate(e.target.value);},valeurMin: dateActuelle, valeurMax: null},

        {labelInput: "Nombre de convives", name: "nombre_convives", type: "number", valeur: nombreConvives,fctChange: (e)=>{setNombreConvives(parseInt(e.target.value) || 1);}, valeurMin: nombreConvivesMinimum, valeurMax: nombreConvivesMaximum},

        {labelInput: "Heure de réservation", name: "heure_reservation", type: "time", valeur: heureReservation, fctChange: (e)=>{setHeure(e.target.value);},valeurMin: heureMinimum, valeurMax: heureMaximum}
    ];
    const listeInputs = [];
    for(let i = 0;i < listeInfosInputs.length;i++)
    {
        listeInputs.push(
            <Input key={i} 
            labelInput={listeInfosInputs[i].labelInput} 
            nameInput={listeInfosInputs[i].name} 
            typeInput={listeInfosInputs[i].type}
            value={listeInfosInputs[i].valeur}
            onChange={listeInfosInputs[i].fctChange}
            valeurMin={listeInfosInputs[i].valeurMin}
            valeurMax={listeInfosInputs[i].valeurMax}
            />
        );
    }

    return(
        <>
            <section className="reservations" id="reservation">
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
                            valideReservation(event,setOuvert);
                            
                        }} noValidate>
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
                <ModalReservation estOuvert={ouvert} onClose={()=>{setOuvert(false)}} creneauReservation={
                    {date_reservation : dateReservation, heure_reservation : heureReservation, nombre_convives : nombreConvives}
                }/>
            </section>
        </>
    );
}

export default Reservation
