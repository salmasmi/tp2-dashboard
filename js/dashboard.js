
// GRAPHIQUE 1 : INSCRIPTIONS PAR MOIS

new Chart(document.querySelector("#graph-inscriptions"), {
    type: "line",

    data: {
        labels: ["Sept.", "Oct.", "Nov.", "Déc."],

        datasets: [{
            label: "Inscriptions",
            data: [32, 45, 28, 19],
            borderColor: "#d96b9b",
            backgroundColor: "rgba(217, 107, 155, 0.15)",
            fill: true,
            tension: 0.4
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});


// GRAPHIQUE 2 : REPARTITION PAR FILIERE

new Chart(document.querySelector("#graph-filieres"), {
    type: "doughnut",

    data: {
        labels: [
            "Développement Web",
            "Réseaux et Sécurité",
            "Intelligence Artificielle",
            "Data Science"
        ],

        datasets: [{
            label: "Répartition par filière",
            data: [35, 25, 20, 20],
            backgroundColor: [
                "#d96b9b",
                "#b9a0e8",
                "#f3b4d0",
                "#927d8d"
            ],
            borderWidth: 2
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});
