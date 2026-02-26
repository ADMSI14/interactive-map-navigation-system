/**
 * Mock data for the kiosk. Replace with real API calls when backend is ready.
 */

export function getRooms() {
  return [
    { id: "1", name: "ITC 136", description: "Lecture room, capacity 80", floor: "C", building: "ITC" },
    { id: "2", name: "ITC 217", description: "Lab room", floor: "2", building: "ITC" },
    { id: "3", name: "Head Hall 15", description: "Seminar room", floor: "1", building: "Head Hall" },
    { id: "4", name: "ITC 101", description: "Main office", floor: "C", building: "ITC" },
    { id: "5", name: "Washroom (C)", description: "Restrooms, Level C", floor: "C", building: "ITC" },
    { id: "6", name: "Washroom (D)", description: "Restrooms, Level D", floor: "D", building: "ITC" },
    { id: "7", name: "Elevator", description: "Elevator to all levels", floor: "C", building: "ITC" },
    { id: "8", name: "Stairs (C)", description: "Stairwell, Level C", floor: "C", building: "ITC" },
    { id: "9", name: "Stairs (D)", description: "Stairwell, Level D", floor: "D", building: "ITC" },
    { id: "10", name: "Student Lounge", description: "Common area, seating", floor: "C", building: "ITC" },
    { id: "11", name: "Vending", description: "Vending machines, snacks", floor: "C", building: "ITC" },
    { id: "12", name: "ITC 234", description: "Faculty office", floor: "2", building: "ITC" },
    { id: "13", name: "ITC 215", description: "Lab instructor office", floor: "2", building: "ITC" },
    { id: "14", name: "ITC 201", description: "Seminar room", floor: "2", building: "ITC" },
    { id: "15", name: "Printer Room", description: "Printers and photocopiers", floor: "C", building: "ITC" },
  ];
}

export function getPeople() {
  return [
    { id: "1", name: "Dr. Jane Smith", role: "Professor", office: "ITC 234", email: "jane.smith@unb.ca" },
    { id: "2", name: "John Doe", role: "Lab Instructor", office: "ITC 215", email: "john.doe@unb.ca" },
    { id: "3", name: "CS Front Desk", role: "Administration", office: "ITC 101", email: "cs@unb.ca" },
    { id: "4", name: "Shadi Aljendi", role: "Assistant Teaching Professor", office: "GE 121", email: "shadi.aljendi@unb.ca" },
    { id: "5", name: "Vikki Babic P.Eng.", role: "Innovation Director, SPECTRAL", office: "N/A", email: "vikki.babic@unb.ca" },
    { id: "6", name: "Scott Bateman", role: "Associate Professor", office: "GC 128C", email: "scottb@unb.ca" },
  ];
}

export function getClasses() {
  return [
    { id: "1", code: "CS 2043", title: "Software Engineering I", room: "ITC 136", time: "Mon Wed 10:00", accessCardRequired: true },
    { id: "2", code: "CS 2263", title: "Data Structures", room: "ITC 217", time: "Tue Thu 14:00", accessCardRequired: true },
    { id: "3", code: "CS 1073", title: "Intro to Programming", room: "Head Hall 15", time: "Mon Wed Fri 11:00", accessCardRequired: false },
  ];
}

export function getNotices() {
  return [
    { id: "1", title: "Winter term add/drop deadline", date: "2025-01-17", body: "Last day to add or drop courses without academic penalty." },
    { id: "2", title: "CS building hours", date: "2025-01-06", body: "ITC and Head Hall are open 7am–10pm on weekdays during term." },
    { id: "3", title: "Co-op info session", date: "2025-01-15", body: "Learn about co-op opportunities. ITC 136, 2pm." },
  ];
}

export function getEvents() {
  return [
    { id: "1", title: "Tech Talk: Industry Panel", date: "Jan 22", time: "2:00 PM", location: "ITC 136", speaker: "Industry guests", accessCardRequired: true },
    { id: "2", title: "CS Social", date: "Jan 25", time: "4:00 PM", location: "Head Hall lobby", speaker: "CS Student Society", accessCardRequired: false },
    { id: "3", title: "Career Fair", date: "Feb 5", time: "10:00 AM – 3:00 PM", location: "Currie Center", speaker: "Various employers", accessCardRequired: false },
  ];
}

/** Map positions for wayfinding (SVG coordinates). Replace with real floor plan data when available. */
export function getMapData() {
  return {
    kiosk: { x: 70, y: 240 },
    rooms: {
      "ITC 101": { x: 70, y: 200 },
      "ITC 136": { x: 130, y: 160 },
      "ITC 217": { x: 260, y: 95 },
      "ITC 234": { x: 245, y: 75 },
      "ITC 215": { x: 275, y: 75 },
      "ITC 201": { x: 230, y: 95 },
      "Head Hall 15": { x: 360, y: 180 },
      "Washroom (C)": { x: 100, y: 130 },
      "Washroom (D)": { x: 255, y: 130 },
      "Elevator": { x: 205, y: 200 },
      "Stairs (C)": { x: 50, y: 130 },
      "Stairs (D)": { x: 230, y: 155 },
      "Student Lounge": { x: 115, y: 95 },
      "Vending": { x: 160, y: 200 },
      "Printer Room": { x: 85, y: 165 },
    },
  };
}

export function getFaqs() {
  return [
    { id: "1", q: "Where is the CS main office?", a: "The CS main office is in ITC 101 (C-level, near this kiosk)." },
    { id: "2", q: "How do I find my professor's office?", a: 'Use "Find a person" on this kiosk, or check the directory on the bulletin board.' },
    { id: "3", q: "Where are washrooms?", a: "Washrooms are on each floor. From C-level, follow the signs to the east wing." },
    { id: "4", q: "Is there WiFi?", a: 'Yes. Connect to "UNB-Secure" with your UNB login, or "UNB-Guest" for visitors.' },
    { id: "5", q: "Where can I study?", a: "Study spaces are in Head Hall lobby and the ITC labs when not in use for classes." },
  ];
}
