import { roomCopy } from "./i18n/roomCopy";
import { mapLabels } from "./i18n/mapLabels";
import { peopleRolesFr } from "./i18n/peopleRoles";

export const translations = {
  en: {
    backToHome: "← Back to Home",
    nav: {
      home: "Home",
      find: "Find",
      faq: "FAQ",
      notices: "Notices",
      events: "Events",
    },
    home: {
      labs: "Labs",
      professors: "Professors",
      map: "Map",
      coop: "Co-op",
      events: "Events",
      feedback: "Feedback",
      faqTitle: "FAQ",
      faqPlaceholder: "Frequently asked questions will appear here.",
    },
    labels: mapLabels.en,
    roomData: roomCopy.en,
    wayfinding: {
      searchPlaceholder: "Search room, class, or person...",
      directingTo: "Directing you to:",
      groundFloorToElevator:
        "Ground floor — follow the highlighted route to the elevator.",
      groundFloorToStairs:
        "Ground floor — follow the highlighted route to the stairs.",
      mapGroundFloorLevelC: "Ground floor — Level C",
      mapFirstFloorLevelD: "First floor — Level D",
      accessRequired: "Access required",
      noResults: "No results for",
      floor: "Floor",
      office: "Office",
      firstFloorTransitPart1:
        "This destination is not on the ground floor. Take the ",
      firstFloorTransitOr: " or ",
      firstFloorTransitPart3:
        "to reach this level, then choose how you arrived:",
      floorAccessLegend: "Floor access",
      keyboardClose: "Close keyboard",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { id: "1", q: "Where is the CS main office?", a: "The CS main office is in ITC 101 (C-level, near this kiosk)." },
        { id: "2", q: "How do I find my professor's office?", a: 'Use "Find a person" on this kiosk, or check the directory on the bulletin board.' },
        { id: "3", q: "Where are washrooms?", a: "Washrooms are on each floor. From C-level, follow the signs to the east wing." },
        { id: "4", q: "Is there WiFi?", a: 'Yes. Connect to "UNB-Secure" with your UNB login, or "UNB-Guest" for visitors.' },
        { id: "5", q: "Where can I study?", a: "Study spaces are in Head Hall lobby and the ITC labs when not in use for classes." },
      ],
    },
    events: {
      title: "Upcoming events",
      speaker: "Speaker:",
      location: "Location:",
      time: "Time:",
      accessRequired: "Access required",
      items: [
        { id: "1", title: "Tech Talk: Industry Panel", date: "Jan 22", time: "2:00 PM", location: "ITC 136", speaker: "Industry guests", accessCardRequired: true },
        { id: "2", title: "CS Social", date: "Jan 25", time: "4:00 PM", location: "Head Hall lobby", speaker: "CS Student Society", accessCardRequired: false },
        { id: "3", title: "Career Fair", date: "Feb 5", time: "10:00 AM – 3:00 PM", location: "Currie Center", speaker: "Various employers", accessCardRequired: false },
      ],
    },
    notices: {
      title: "Important notices",
      items: [
        { id: "1", date: "2025-01-17", title: "Winter term add/drop deadline", body: "Last day to add or drop courses without academic penalty." },
        { id: "2", date: "2025-01-06", title: "CS building hours", body: "ITC and Head Hall are open 7am–10pm on weekdays during term." },
        { id: "3", date: "2025-01-15", title: "Co-op info session", body: "Learn about co-op opportunities. ITC 136, 2pm." },
      ],
    },
    labs: {
      title: "Labs",
      hint: "Computer lab locations and hours.",
      items: [
        { id: "1", name: "ITC 136", description: "Main teaching lab, 80 seats. Open when not in use for classes.", hours: "Mon–Fri 8am–10pm" },
        { id: "2", name: "ITC 217", description: "Programming lab. Reservations available for group work.", hours: "Mon–Fri 9am–6pm" },
        { id: "3", name: "Head Hall 15", description: "Seminar and lab space. Check schedule at door.", hours: "By appointment" },
        { id: "4", name: "ITD 414", description: "Check schedule at the door.", hours: "See door" },
        { id: "5", name: "ITD 415", description: "Check schedule at the door.", hours: "See door" },
      ],
    },
    professors: {
      title: "People",
      hint: "Faculty and staff offices.",
      rolesById: {} as Record<string, string>,
      items: [
        { id: "1", name: "Dr. Jane Smith", role: "Professor", office: "ITC 234", email: "jane.smith@unb.ca" },
        { id: "2", name: "John Doe", role: "Lab Instructor", office: "ITC 215", email: "john.doe@unb.ca" },
        { id: "3", name: "CS Front Desk", role: "Administration", office: "ITC 101", email: "cs@unb.ca" },
      ],
    },
    coop: {
      title: "Co-op",
      hint: "Co-op and career resources.",
      items: [
        { id: "1", title: "Applying for co-op", body: "Submit your application through the UNB co-op portal. Deadlines are posted each term. Contact the CS co-op coordinator for help." },
        { id: "2", title: "Employer visits", body: "Employers often visit campus for info sessions and interviews. Check the Events tab and your email for announcements." },
        { id: "3", title: "Career Fair", body: "The annual Career Fair is held in the Currie Center. Bring your résumé and dress professionally." },
      ],
    },
    feedback: {
      title: "Feedback",
      hint: "Share your feedback about the kiosk.",
      submitLabel: "Submit",
      placeholder: "Your feedback helps us improve.",
      thankYouTitle: "Thank you",
      thankYouMessage: "Thank you for your feedback. We appreciate you taking the time to help us improve.",
      close: "Close",
    },
    timeout: {
      title: "Session timeout",
      message: "Your session will timeout in {seconds} seconds. Do you need more time?",
      needMoreTime: "Yes, I need more time",
    },
  },
  fr: {
    backToHome: "← Retour à l'accueil",
    nav: {
      home: "Accueil",
      find: "Trouver",
      faq: "FAQ",
      notices: "Avis",
      events: "Événements",
    },
    home: {
      labs: "Laboratoires",
      professors: "Professeurs",
      map: "Carte",
      coop: "Co-op",
      events: "Événements",
      feedback: "Commentaires",
      faqTitle: "FAQ",
      faqPlaceholder: "Les questions fréquentes apparaîtront ici.",
    },
    labels: mapLabels.fr,
    roomData: roomCopy.fr,
    wayfinding: {
      searchPlaceholder: "Rechercher salle, cours ou personne...",
      directingTo: "Direction :",
      groundFloorToElevator:
        "Rez-de-chaussée — suivez l'itinéraire mis en évidence vers l'ascenseur.",
      groundFloorToStairs:
        "Rez-de-chaussée — suivez l'itinéraire mis en évidence vers l'escalier.",
      mapGroundFloorLevelC: "Rez-de-chaussée — Niveau C",
      mapFirstFloorLevelD: "Premier étage — Niveau D",
      accessRequired: "Accès requis",
      noResults: "Aucun résultat pour",
      floor: "Étage",
      office: "Bureau",
      firstFloorTransitPart1:
        "Cette destination n'est pas au rez-de-chaussée. Prenez l'",
      firstFloorTransitOr: " ou l'",
      firstFloorTransitPart3:
        "pour atteindre ce niveau, puis indiquez comment vous êtes arrivé :",
      floorAccessLegend: "Accès aux étages",
      keyboardClose: "Fermer le clavier",
    },
    faq: {
      title: "Foire aux questions",
      items: [
        { id: "1", q: "Où est le bureau principal du Département d'informatique?", a: "Le bureau principal est au ITC 101 (niveau C, près de ce kiosque)." },
        { id: "2", q: "Comment trouver le bureau de mon professeur?", a: "Utilisez « Trouver une personne » sur ce kiosque ou consultez l'annuaire au tableau d'affichage." },
        { id: "3", q: "Où sont les toilettes?", a: "Il y a des toilettes à chaque étage. Depuis le niveau C, suivez les panneaux vers l'aile est." },
        { id: "4", q: "Y a-t-il du WiFi?", a: "Oui. Connectez-vous à « UNB-Secure » avec votre compte UNB ou « UNB-Guest » pour les visiteurs." },
        { id: "5", q: "Où puis-je étudier?", a: "Espaces d'étude au vestibule Head Hall et dans les labos ITC quand ils ne sont pas utilisés pour les cours." },
      ],
    },
    events: {
      title: "Événements à venir",
      speaker: "Conférencier :",
      location: "Lieu :",
      time: "Heure :",
      accessRequired: "Accès requis",
      items: [
        { id: "1", title: "Tech Talk : table ronde industrie", date: "22 janv.", time: "14 h", location: "ITC 136", speaker: "Invités du milieu", accessCardRequired: true },
        { id: "2", title: "Social CS", date: "25 janv.", time: "16 h", location: "Vestibule Head Hall", speaker: "Association des étudiants en informatique", accessCardRequired: false },
        { id: "3", title: "Salon des carrières", date: "5 févr.", time: "10 h – 15 h", location: "Currie Center", speaker: "Divers employeurs", accessCardRequired: false },
      ],
    },
    notices: {
      title: "Avis importants",
      items: [
        { id: "1", date: "2025-01-17", title: "Date limite d'ajout/abandon du trimestre d'hiver", body: "Dernier jour pour ajouter ou abandonner des cours sans pénalité académique." },
        { id: "2", date: "2025-01-06", title: "Heures d'ouverture des édifices CS", body: "ITC et Head Hall sont ouverts de 7 h à 22 h en semaine pendant la session." },
        { id: "3", date: "2025-01-15", title: "Session d'info stages", body: "Renseignez-vous sur les stages. ITC 136, 14 h." },
      ],
    },
    labs: {
      title: "Laboratoires",
      hint: "Emplacements et heures des salles informatiques.",
      items: [
        { id: "1", name: "ITC 136", description: "Salle de cours principale, 80 places. Ouvert quand il n'y a pas de cours.", hours: "Lun–ven 8 h – 22 h" },
        { id: "2", name: "ITC 217", description: "Laboratoire de programmation. Réservation possible pour travaux en groupe.", hours: "Lun–ven 9 h – 18 h" },
        { id: "3", name: "Head Hall 15", description: "Salle de séminaire et labo. Horaire affiché à la porte.", hours: "Sur rendez-vous" },
        { id: "4", name: "ITD 414", description: "Consultez l'horaire affiché à la porte.", hours: "Voir la porte" },
        { id: "5", name: "ITD 415", description: "Consultez l'horaire affiché à la porte.", hours: "Voir la porte" },
      ],
    },
    professors: {
      title: "Personnel",
      hint: "Bureaux du corps professoral et du personnel.",
      rolesById: peopleRolesFr,
      items: [
        { id: "1", name: "Dre Jane Smith", role: "Professeure", office: "ITC 234", email: "jane.smith@unb.ca" },
        { id: "2", name: "John Doe", role: "Instructeur de labo", office: "ITC 215", email: "john.doe@unb.ca" },
        { id: "3", name: "Réception CS", role: "Administration", office: "ITC 101", email: "cs@unb.ca" },
      ],
    },
    coop: {
      title: "Stages",
      hint: "Ressources pour les stages et la carrière.",
      items: [
        { id: "1", title: "Postuler aux stages", body: "Soumettez votre candidature via le portail des stages UNB. Les dates limites sont affichées chaque trimestre. Contactez le coordonnateur des stages en informatique pour de l'aide." },
        { id: "2", title: "Visites d'employeurs", body: "Les employeurs visitent souvent le campus pour des séances d'information et des entretiens. Consultez l'onglet Événements et votre courriel." },
        { id: "3", title: "Salon des carrières", body: "Le salon des carrières annuel a lieu au Currie Center. Apportez votre CV et habillez-vous de façon professionnelle." },
      ],
    },
    feedback: {
      title: "Commentaires",
      hint: "Partagez vos commentaires sur le kiosque.",
      submitLabel: "Soumettre",
      placeholder: "Vos commentaires nous aident à nous améliorer.",
      thankYouTitle: "Merci",
      thankYouMessage: "Merci pour vos commentaires. Nous apprécions le temps que vous prenez pour nous aider à nous améliorer.",
      close: "Fermer",
    },
    timeout: {
      title: "Expiration de la session",
      message: "Votre session expirera dans {seconds} seconde(s). Avez-vous besoin de plus de temps?",
      needMoreTime: "Oui, j'ai besoin de plus de temps",
    },
  },
};

export type Lang = keyof typeof translations;
