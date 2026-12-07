document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('surveyForm');


    if (!form) return;

    form.addEventListener('submit', function(event) {
        let isValid = true;
        let hibaUzenetek = [];


        const nevInput = document.getElementById('nev');
        const emailInput = document.getElementById('email');
        const selectUpdate = document.getElementById('kedvenc-ujitas');
        const adatkezelesInput = document.getElementById('adatkezeles');


        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(el => el.classList.remove('input-error'));
        if (adatkezelesInput.parentElement) {
            adatkezelesInput.parentElement.style.color = ""; 
        }

        if (nevInput.value.trim().length < 3) {
            nevInput.classList.add('input-error');
            hibaUzenetek.push("- A névnek legalább 3 karakter hosszúnak kell lennie.");
            isValid = false;
        }

        if (emailInput.value.trim() !== "") {
            if (!emailInput.value.includes('@')) { 
                emailInput.classList.add('input-error');
                hibaUzenetek.push("- Kérlek, valós e-mail címet adj meg!");
                isValid = false;
            }
        }

        if (selectUpdate.value === "") {
            selectUpdate.classList.add('input-error');
            hibaUzenetek.push("- Kérlek válassz kedvenc újítást a listából.");
            isValid = false;
        }

        if (!adatkezelesInput.checked) {
            adatkezelesInput.parentElement.style.color = "red";
            hibaUzenetek.push("- A beküldéshez el kell fogadnod az adatkezelési szabályzatot.");
            isValid = false;
        }

        // --- DÖNTÉS ---
        if (!isValid) {
            event.preventDefault();
            alert("Hiba az űrlapon:\n\n" + hibaUzenetek.join("\n"));
        } else {
            alert("Köszönjük a véleményed! Az adatok küldése folyamatban...");
        }
    });
});