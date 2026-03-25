/** Map and facility strings (EN / FR) for FloorMap and FirstFloorMap. */
export type MapLabelsBundle = {
  maleToilet: string;
  femaleToilet: string;
  elevator: string;
  stairs: string;
  maleWashroom: string;
  femaleWashroom: string;
  youAreHere: string;
  lab: string;
  classroom: string;
  studySpace: string;
  itdStudySpace: string;
  firstFloorMapAria: string;
  floorMapHover: Record<string, string>;
  firstFloorHoverLab: string;
};

export const mapLabels: Record<"en" | "fr", MapLabelsBundle> = {
  en: {
    maleToilet: "Male toilet",
    femaleToilet: "Female toilet",
    elevator: "Elevator",
    stairs: "Stairs",
    maleWashroom: "Male washroom",
    femaleWashroom: "Female washroom",
    youAreHere: "You are here",
    lab: "Lab",
    classroom: "Classroom",
    studySpace: "Study space",
    itdStudySpace: "ITD Study space",
    firstFloorMapAria: "ITD building map — first floor",
    floorMapHover: {
      "314": "ITC 314 — Co-op Office",
      "315": "ITC 315 — Currie Candace",
      "316": "ITC 316 — Facey Bryan",
      "317": "ITC 317 — Classroom",
      "318": "ITC 318 — Kent Kenneth",
      "319": "ITC 319 — Hull, Sonya",
      "320": "ITC 320 — McAllister Andrew",
      "321": "ITC 321 — Bremner David",
      "322": "ITC 322 — Evans Patricia",
      "323": "ITC 323 — Avegay Galinato",
    },
    firstFloorHoverLab: "Lab",
  },
  fr: {
    maleToilet: "Toilettes hommes",
    femaleToilet: "Toilettes femmes",
    elevator: "Ascenseur",
    stairs: "Escalier",
    maleWashroom: "Toilettes hommes",
    femaleWashroom: "Toilettes femmes",
    youAreHere: "Vous êtes ici",
    lab: "Laboratoire",
    classroom: "Salle de cours",
    studySpace: "Espace d'étude",
    itdStudySpace: "ITD Espace d'étude",
    firstFloorMapAria: "Plan ITD — premier étage",
    floorMapHover: {
      "314": "ITC 314 — Bureau de stages",
      "315": "ITC 315 — Currie Candace",
      "316": "ITC 316 — Facey Bryan",
      "317": "ITC 317 — Salle de cours",
      "318": "ITC 318 — Kent Kenneth",
      "319": "ITC 319 — Hull, Sonya",
      "320": "ITC 320 — McAllister Andrew",
      "321": "ITC 321 — Bremner David",
      "322": "ITC 322 — Evans Patricia",
      "323": "ITC 323 — Avegay Galinato",
    },
    firstFloorHoverLab: "Laboratoire",
  },
};
