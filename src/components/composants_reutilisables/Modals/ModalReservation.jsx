import { createPortal } from 'react-dom'
import Input from '../Input'
import BoutonDore from '../BoutonDore'
import '../../../styles/modalreservation.css'
import {useState,useRef} from "react";
import ModalConfirmation from './ModalConfirmation'
function ModalReservation({estOuvert, onClose, creneauReservation})
{
    if(!estOuvert)
        return null;
    const [nom, setNom] = useState("");
    const [prenom, setPrenom] = useState("");
    const [mail, setMail] = useState("");

    const [estConfirme, setConfirme] = useState(false);
    const modalRef = useRef(null);
    return(
        createPortal(
            <div className="back-modal">
                <div className="box-modal" id="box-modal" ref={modalRef}>
                    {estConfirme ? <ModalConfirmation infosUtilisateurs={{nom_utilisateur: nom, prenom_utilisateur: prenom, mail_utilisateur: mail}} onClose={onClose} refBoxModal={modalRef} creneauReservation={creneauReservation}/> :
                        <div className="modal-content">
                            <div className="icon-part">
                                <button className="close-btn" onClick={onClose}>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        width="24"
                                        height="24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="1.5"
                                        stroke-linecap="round"
                                    >
                                        <path
                                            d="M5 5L19 19M19 5L5 19"
                                            stroke="currentColor"
                                            stroke-width="1.5"
                                            stroke-linecap="round"
                                        />
                                    </svg>
                                </button>
                            </div>
                            <h3>Confirmer votre réservation</h3>

                            <form action="POST" className="form-modal" onSubmit={(e)=>{
                                e.preventDefault();
                                setConfirme(true);
                            }}>
                                <Input labelInput={"Nom"} nameInput={"nom_reservation"} typeInput={"text"} valeur={nom} onChange={(e)=>{
                                    setNom(e.target.value);

                                }}/>
                                <Input labelInput={"Prenom"} nameInput={"prenom_reservation"} typeInput={"text"} valeur={prenom} onChange={(e)=>{
                                    setPrenom(e.target.value);

                                }}/>
                                <Input labelInput={"Adresse mail"} nameInput={"mail_reservation"} typeInput={"email"} valeur={mail} onChange={(e)=>{
                                    setMail(e.target.value);

                                }}/>
                                <BoutonDore texte={"Confirmer la réservation"}/>

                            </form>
                        </div>
                    }
                </div>
            </div>,document.body
            
        )
        
            
            
        
    );
}

export default ModalReservation;