
// FONCTION DE VERIFICATION

function verifier(champ, message) {

    const erreur = document.querySelector(`#err-${champ.id}`);

    if (erreur) {
        erreur.textContent = message;
    }

    champ.setAttribute(
        "aria-invalid",
        message ? "true" : "false"
    );

    return message === "";
}


// INSCRIPTION

const inscription = document.querySelector("#inscription");

if (inscription) {

    inscription.addEventListener("submit", function(e) {

        e.preventDefault();

        const nom = inscription.querySelector("#nom");
        const email = inscription.querySelector("#email");
        const password = inscription.querySelector("#password");
        const confirmation = inscription.querySelector("#confirmation");

        let valide = true;

        valide = verifier(
            nom,
            nom.value.trim().length >= 2
                ? ""
                : "Le nom doit contenir au moins 2 caractères"
        ) && valide;

        valide = verifier(
            email,
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)
                ? ""
                : "Adresse e-mail invalide"
        ) && valide;

        valide = verifier(
            password,
            password.value.length >= 8 && /\d/.test(password.value)
                ? ""
                : "8 caractères minimum, dont un chiffre"
        ) && valide;

        valide = verifier(
            confirmation,
            confirmation.value === password.value
                ? ""
                : "Les mots de passe ne correspondent pas"
        ) && valide;

        if (valide) {
            window.location.href = "dashboard.html";
        }

    });
}


// CONNEXION

const connexion = document.querySelector("#connexion");

if (connexion) {

    connexion.addEventListener("submit", function(e) {

        e.preventDefault();

        const email = connexion.querySelector("#email");
        const password = connexion.querySelector("#password");

        let valide = true;

        valide = verifier(
            email,
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)
                ? ""
                : "Adresse e-mail invalide"
        ) && valide;

        valide = verifier(
            password,
            password.value.trim() !== ""
                ? ""
                : "Mot de passe obligatoire"
        ) && valide;

        if (valide) {
            window.location.href = "dashboard.html";
        }

    });
}
