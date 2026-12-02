import {createPortal} from "react-dom";
import '../../../styles/modalconfirmation.css'
function ModalConfirmation({nom,prenom,mail,onClose,refBoxModal})
{
    
    return(
        createPortal(
            <div className="box-confirmation">
                <h3>Merci {prenom} {nom} pour votre réservation !</h3>
                <span>Un mail de confirmation a été envoyé à l'adresse {mail}.</span>
                <button className="btn-gold" onClick={onClose}>Fermer</button>
            </div>, refBoxModal.current
        )
        //idee: créer un portal pour pouvoir réutiliser box-modal et box-confirmation dans le même composant, et donc éviter de créer un nouveau portal pour chaque modal.
        //idee: compacter nom, prenom, mail dans une liste associative
    )
}

export default ModalConfirmation;