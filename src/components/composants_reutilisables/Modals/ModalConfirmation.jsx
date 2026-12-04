import {createPortal} from "react-dom";
import '../../../styles/modalconfirmation.css'
function ModalConfirmation({infosUtilisateurs,onClose,refBoxModal,creneauReservation})
{
    const dateFormatee = new Date(creneauReservation.date_reservation).toLocaleDateString("fr-FR",
        {
            "weekday": "long",
            "day": "numeric",
            "month":"long",
            "year": "numeric"
        }
    );
    return(
        createPortal(
            <div className="box-confirmation">
                <h3>Merci {infosUtilisateurs.prenom_utilisateur} {infosUtilisateurs.nom_utilisateur} pour votre réservation !</h3>
                <span>Un mail de confirmation a été envoyé à l'adresse {infosUtilisateurs.mail_utilisateur}.</span>
                <span>Une table vous attend le {dateFormatee} à {creneauReservation.heure_reservation} pour vos {creneauReservation.nombre_convives} convives.</span>
                <button className="btn-gold" onClick={onClose}>Fermer</button>
            </div>, refBoxModal.current
        )
        //idee: compacter nom, prenom, mail dans une liste associative
    )
}

export default ModalConfirmation;