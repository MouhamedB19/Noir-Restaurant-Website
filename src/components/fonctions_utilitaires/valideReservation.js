import Temps from './Temps.jsx'
function valideReservation(event, setOuvert) {
    event.preventDefault();

    const formulaire = event.currentTarget;

    const dateInput = formulaire.elements.namedItem("date_reservation");
    const heureInput = formulaire.elements.namedItem("heure_reservation");
    const nombreConvivesInput = formulaire.elements.namedItem("nombre_convives");
    
    dateInput.setCustomValidity("");
    heureInput.setCustomValidity("");

    const dateActuelle = Temps.DateAujourdhui();


    if (dateInput.value < dateActuelle) {
        dateInput.setCustomValidity(
            "La date sélectionnée est déjà passée."
        );
    }

    
    if (heureInput.value < "19:00" || heureInput.value > "22:00") {
        heureInput.setCustomValidity(
            "Nos réservations sont disponibles de 19h à 23h."
        );
    }

    if (nombreConvivesInput.value < 1 || nombreConvivesInput.value > 20) {
        nombreConvivesInput.setCustomValidity(
            "Le nombre de convives doit être compris entre 1 et 20."
        );
    }

    if (!formulaire.reportValidity()) {
        return;
    }
    setOuvert(true);
}

export default valideReservation;