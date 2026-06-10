// 🚌 ENQUÊTE MOBILITÉ - USAGERS DES ARRÊTS DE BUS
// Questionnaire interview usagers (rabattement vers l'arrêt de bus)

export const templateSurveyQuestions = [
    // 🎂 Q1 - Âge (ne pas insister si refus)
    {
        id: "Q1",
        text: "Quel est votre âge ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "18-25 ans", next: "Q2" },
            { id: 2, text: "25-40 ans", next: "Q2" },
            { id: 3, text: "40-55 ans", next: "Q2" },
            { id: 4, text: "Plus de 55 ans", next: "Q2" },
            { id: 5, text: "Ne souhaite pas répondre", next: "Q2" }
        ]
    },

    // 🏠 Q2 - Commune d'habitation
    {
        id: "Q2",
        text: "Quelle est votre commune d'habitation ?",
        type: 'commune',
        next: "Q3"
    },

    // 🎯 Q3 - Commune de destination
    {
        id: "Q3",
        text: "Quelle est votre commune de destination ?",
        type: 'commune',
        next: "Q4"
    },

    // 🚶 Q4 - Mode de transport pour rejoindre l'arrêt de bus
    // Seul "En voiture" poursuit le questionnaire, les autres terminent.
    {
        id: "Q4",
        text: "Quel mode de transport avez-vous utilisé pour rejoindre l'arrêt de bus ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "À pied", next: "end" },
            { id: 2, text: "En voiture", next: "Q5" },
            { id: 3, text: "En bus", next: "end" },
            { id: 4, text: "En vélo", next: "end" }
        ]
    },

    // 🚗 Q5 - Covoiturage (si venu en voiture)
    {
        id: "Q5",
        text: "Avez-vous fait du covoiturage ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "Oui", next: "Q6" },
            { id: 2, text: "Non", next: "Q6" }
        ]
    },

    // 🅿️ Q6 - Parking utilisé (montrer le plan avec les numéros de poches)
    {
        id: "Q6",
        text: "Sur quel parking vous êtes-vous garé(e) ?",
        type: 'singleChoice',
        image: "plan.png",
        imageAlt: "Plan des poches de parking",
        options: [
            { id: 1, text: "Parking 1", next: "Q7" },
            { id: 2, text: "Parking 2", next: "Q7" },
            { id: 3, text: "Parking 3", next: "Q7" },
            { id: 4, text: "Parking 4", next: "Q7" },
            { id: 5, text: "Parking 5", next: "Q7" }
        ]
    },

    // ⏱️ Q7 - Durée de stationnement prévue
    {
        id: "Q7",
        text: "Combien de temps allez-vous rester garé(e) ?",
        type: 'freeText',
        freeTextPlaceholder: "Durée prévue (ex : 2h, la journée...)",
        next: "end"
    }
];
