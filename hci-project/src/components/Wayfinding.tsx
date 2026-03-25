import { useEffect, useMemo, useRef, useState } from "react";
import { getRooms, getPeople, getClasses } from "../data/mockData";
import FloorMap from "./FloorMap";
import FirstFloorMap from "./FirstFloorMap";
import { AccessIcon } from "./AccessIcon";
import { nodes } from "../data/wayfindingGraph";
import type { translations } from "../translations";
import type { Lang } from "../translations";
import KioskOnScreenKeyboard from "./KioskOnScreenKeyboard";

/** Rooms shown on `FirstFloorMap` (search + routing IDs). */
const FIRST_FLOOR_ROOM_IDS = new Set([
  "414",
  "415",
  "418",
  "419",
  "420",
  "421",
  "422",
  "423",
]);

/** Level-D washrooms (mock room id `"6"`); requires elevator/stairs then `FirstFloorMap`. */
const WASHROOM_D_ID = "washroom-d";

interface WayfindingProps {
  t: (typeof translations)[Lang];
  lang: Lang;
}

function formatDestinationLabel(
  destId: string,
  t: (typeof translations)[Lang],
) {
  const L = t.labels;
  if (/^\d{3}$/.test(destId))
    return FIRST_FLOOR_ROOM_IDS.has(destId) ? `ITD ${destId}` : `ITC ${destId}`;
  if (destId === "study-space") return L.itdStudySpace;
  if (destId === WASHROOM_D_ID)
    return t.roomData["6"]?.name ?? "Washroom (D)";
  if (destId === "mens-wash") return L.maleWashroom;
  if (destId === "womens-wash") return L.femaleWashroom;
  if (destId === "stairs-entry") return L.stairs;
  if (destId === "elevator") return L.elevator;
  return destId;
}

function toFloorMapIds(
  roomNameOrId: string | null,
  t: (typeof translations)[Lang],
): string[] {
  if (!roomNameOrId) return [];
  const s = roomNameOrId.trim();

  // Already an internal id (like "323", "elevator", "mens-wash")
  if (nodes[s]) return [s];

  // "ITC 323" / "ITC323" / "ITC-323" => "323"
  const m = s.match(/\b(\d{3})\b/);
  if (m) {
    if (FIRST_FLOOR_ROOM_IDS.has(m[1])) return [m[1]];
    if (nodes[m[1]]) return [m[1]];
  }

  const lower = s.toLowerCase();
  const L = t.labels;

  // Exact localized names (elevator / stairs rooms)
  if (lower === L.elevator.toLowerCase() && nodes["elevator"]) return ["elevator"];
  if (lower === L.stairs.toLowerCase() && nodes["stairs-entry"])
    return ["stairs-entry"];

  // Study space (EN + FR phrases)
  if (
    /study\s*space/i.test(s) ||
    /espace\s*d['']étude/i.test(lower) ||
    lower === L.itdStudySpace.toLowerCase() ||
    lower === L.studySpace.toLowerCase()
  ) {
    return ["study-space"];
  }

  // Washroom (C) — ground floor only (same map as kiosk)
  if (/washroom\s*\(\s*c\s*\)/i.test(s) || /toilettes\s*\(\s*c\s*\)/i.test(s)) {
    return ["mens-wash", "womens-wash"];
  }

  // Washroom (D) / Toilettes (D) — level D (first floor); elevator/stairs required
  if (/washroom\s*\(\s*d\s*\)/i.test(s) || /toilettes\s*\(\s*d\s*\)/i.test(s)) {
    return [WASHROOM_D_ID];
  }

  // Female toilets before male (substring traps: "female" contains "male", "women" contains "men")
  if (
    /\bfemale\b/.test(lower) ||
    lower.includes("women") ||
    lower.includes("femmes") ||
    lower.includes("dames")
  ) {
    if (nodes["womens-wash"]) return ["womens-wash"];
  }
  if (
    /\bmale\b/.test(lower) ||
    lower.includes("hommes") ||
    (/\bmen\b/.test(lower) && !lower.includes("women"))
  ) {
    if (nodes["mens-wash"]) return ["mens-wash"];
  }

  if (
    lower.includes("washroom") ||
    lower.includes("washrooms") ||
    lower.includes("toilette") ||
    lower.includes("toilettes") ||
    lower.includes("restroom")
  ) {
    const out: string[] = [];
    if (nodes["mens-wash"]) out.push("mens-wash");
    if (nodes["womens-wash"]) out.push("womens-wash");
    return out;
  }

  if (
    (lower.includes("ascenseur") || lower.includes("elevator")) &&
    nodes["elevator"]
  ) {
    return ["elevator"];
  }
  if (
    (lower.includes("escalier") || lower.includes("stairs")) &&
    nodes["stairs-entry"]
  ) {
    return ["stairs-entry"];
  }

  return [];
}

function isFirstFloorDestination(ids: string[] | null): boolean {
  return Boolean(
    ids?.length &&
      ids.every(
        (id) =>
          FIRST_FLOOR_ROOM_IDS.has(id) ||
          id === "study-space" ||
          id === WASHROOM_D_ID,
      ),
  );
}

function getRoomName(
  item: { name?: string; room?: string; office?: string; _type: string },
  type: string,
): string | null {
  if (type === "room") return item.name ?? null;
  if (type === "class") return item.room ?? null;
  if (type === "person") return item.office ?? null;
  return null;
}

type SearchItem =
  | (ReturnType<typeof getRooms>[number] & { _type: "room" })
  | (ReturnType<typeof getPeople>[number] & { _type: "person" })
  | (ReturnType<typeof getClasses>[number] & { _type: "class" });

export function Wayfinding({ t, lang }: WayfindingProps) {
  const [search, setSearch] = useState("");
  const [destinationRooms, setDestinationRooms] = useState<string[] | null>(
    null,
  );
  const [destinationAccessCard, setDestinationAccessCard] = useState(false);
  const [firstFloorAccess, setFirstFloorAccess] = useState<
    "elevator" | "stairs" | null
  >(null);
  const [firstFloorPhase, setFirstFloorPhase] = useState<
    "idle" | "ground-preview" | "first-floor"
  >("idle");
  const w = t.wayfinding;

  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const roomsForSearch = useMemo(() => {
    const raw = getRooms();
    return raw.map((r) => {
      const c = t.roomData[r.id];
      const loc = c ? { ...r, name: c.name, description: c.description } : r;
      const blob = [
        loc.name,
        loc.description,
        loc.floor,
        loc.building,
        r.name,
        r.description,
      ]
        .join(" ")
        .toLowerCase();
      return { ...loc, _searchBlob: blob };
    });
  }, [t]);

  const peopleForSearch = useMemo(() => {
    const raw = getPeople();
    return raw.map((p) => {
      const roleLoc = t.professors.rolesById?.[p.id] ?? p.role;
      const loc = { ...p, role: roleLoc };
      const blob = [loc.name, loc.role, p.role, loc.office, loc.email ?? ""]
        .join(" ")
        .toLowerCase();
      return { ...loc, _searchBlob: blob };
    });
  }, [t]);

  useEffect(() => {
    if (firstFloorPhase !== "ground-preview") return;
    const id = window.setTimeout(() => {
      setFirstFloorPhase("first-floor");
    }, 5000);
    return () => clearTimeout(id);
  }, [firstFloorPhase, firstFloorAccess]);

  // Close the on-screen keyboard whenever we actually pick a destination,
  // even if focus/rehydration events make `onFocus` fire again.
  useEffect(() => {
    if (destinationRooms && destinationRooms.length > 0) {
      setKeyboardOpen(false);
    }
  }, [destinationRooms]);

  const showFirstFloorMap =
    firstFloorAccess !== null && firstFloorPhase === "first-floor";
  const showGroundFloorTransitPreview =
    firstFloorAccess !== null && firstFloorPhase === "ground-preview";

  const groundFloorDestinationRooms: string[] | null = showGroundFloorTransitPreview
    ? firstFloorAccess === "elevator"
      ? ["elevator"]
      : ["stairs-entry"]
    : destinationRooms?.includes(WASHROOM_D_ID) && firstFloorAccess === null
      ? null
      : destinationRooms;

  const awaitingFirstFloorTransit =
    isFirstFloorDestination(destinationRooms) && firstFloorAccess === null;

  const classes = getClasses();

  const allItems = useMemo(() => {
    const s = search.trim().toLowerCase();
    if (!s) return [];
    const out: SearchItem[] = [];
    roomsForSearch.forEach((r) => {
      if (r._searchBlob.includes(s)) {
        const { _searchBlob: _b, ...room } = r;
        out.push({ ...room, _type: "room" });
      }
    });
    classes.forEach((c) => {
      const str = Object.values(c).join(" ").toLowerCase();
      if (str.includes(s)) out.push({ ...c, _type: "class" });
    });
    peopleForSearch.forEach((p) => {
      if (p._searchBlob.includes(s)) {
        const { _searchBlob: _b, ...person } = p;
        out.push({ ...person, _type: "person" });
      }
    });
    return out;
  }, [search, roomsForSearch, classes, peopleForSearch]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    if (!value.trim()) {
      setDestinationRooms(null);
      setDestinationAccessCard(false);
      setFirstFloorAccess(null);
      setFirstFloorPhase("idle");
    }
  };

  const applySearchEditWithCursor = (nextValue: string, nextCursor: number) => {
    handleSearchChange(nextValue);
    // Restore focus + caret on the next frame.
    window.requestAnimationFrame(() => {
      const el = searchInputRef.current;
      if (!el) return;
      el.focus();
      try {
        el.setSelectionRange(nextCursor, nextCursor);
      } catch {
        // Some browsers may throw if element isn't ready.
      }
    });
  };

  const insertTextAtCursor = (text: string) => {
    const el = searchInputRef.current;
    const start = el?.selectionStart ?? search.length;
    const end = el?.selectionEnd ?? start;

    const next = search.slice(0, start) + text + search.slice(end);
    const nextCursor = start + text.length;
    applySearchEditWithCursor(next, nextCursor);
  };

  const backspaceAtCursor = () => {
    const el = searchInputRef.current;
    const start = el?.selectionStart ?? search.length;
    const end = el?.selectionEnd ?? start;

    if (start !== end) {
      // Delete selection.
      const next = search.slice(0, start) + search.slice(end);
      applySearchEditWithCursor(next, start);
      return;
    }

    if (start <= 0) return;
    const next = search.slice(0, start - 1) + search.slice(end);
    applySearchEditWithCursor(next, start - 1);
  };

  const handleSelect = (item: SearchItem) => {
    setKeyboardOpen(false);
    const roomName = getRoomName(item, item._type);
    const destIds = toFloorMapIds(roomName, t);
    if (destIds.length === 0) return;

    setDestinationRooms(destIds);
    setDestinationAccessCard(
      item._type === "class" && item.accessCardRequired === true,
    );
    setFirstFloorAccess(null);
    setFirstFloorPhase("idle");
  };

  const L = t.labels;

  return (
    <div className="wayfinding-screen">
      <div className="map-container">
        <div className="wayfinding-map-frame">
          <h2 className="wayfinding-map-title">
            {showFirstFloorMap ? w.mapFirstFloorLevelD : w.mapGroundFloorLevelC}
          </h2>
          {showFirstFloorMap ? (
            <FirstFloorMap
              povOrigin={firstFloorAccess!}
              destinationRooms={
                destinationRooms?.includes(WASHROOM_D_ID)
                  ? ["mens-wash", "womens-wash"]
                  : destinationRooms
              }
              mapLabels={L}
              onClick={(roomId: string) => setDestinationRooms([roomId])}
            />
          ) : (
            <FloorMap
              destinationRooms={groundFloorDestinationRooms}
              mapLabels={L}
              onClick={(roomId: string) => setDestinationRooms([roomId])}
            />
          )}
        </div>
      </div>
      <div className="wayfinding-overlay">
        {awaitingFirstFloorTransit && (
          <div className="first-floor-transit">
            <p className="first-floor-transit-hint">
              {w.firstFloorTransitPart1}
              <strong>{L.elevator}</strong>
              {w.firstFloorTransitOr}
              <strong>{L.stairs}</strong> {w.firstFloorTransitPart3}
            </p>
            <fieldset className="first-floor-transit-fieldset">
              <legend className="visually-hidden">{w.floorAccessLegend}</legend>
              <label className="first-floor-transit-option">
                <input
                  type="radio"
                  name="first-floor-access"
                  value="elevator"
                  checked={firstFloorAccess === "elevator"}
                  onChange={() => {
                    setFirstFloorAccess("elevator");
                    setFirstFloorPhase("ground-preview");
                  }}
                />
                {L.elevator}
              </label>
              <label className="first-floor-transit-option">
                <input
                  type="radio"
                  name="first-floor-access"
                  value="stairs"
                  checked={firstFloorAccess === "stairs"}
                  onChange={() => {
                    setFirstFloorAccess("stairs");
                    setFirstFloorPhase("ground-preview");
                  }}
                />
                {L.stairs}
              </label>
            </fieldset>
          </div>
        )}
        {destinationRooms && destinationRooms.length > 0 && (
          <p className="direction-hint">
            {showGroundFloorTransitPreview ? (
              <>
                {firstFloorAccess === "elevator"
                  ? w.groundFloorToElevator
                  : w.groundFloorToStairs}{" "}
                {w.directingTo}{" "}
                <strong>
                  {destinationRooms
                    .map((id) => formatDestinationLabel(id, t))
                    .join(" + ")}
                </strong>
              </>
            ) : (
              <>
                {w.directingTo}{" "}
                <strong>
                  {destinationRooms
                    .map((id) => formatDestinationLabel(id, t))
                    .join(" + ")}
                </strong>
              </>
            )}
            {destinationAccessCard && (
              <span className="access-badge">
                <AccessIcon /> {w.accessRequired}
              </span>
            )}
          </p>
        )}
        <div
          className="search-row"
          onPointerDown={() => setKeyboardOpen(true)}
        >
          <input
            type="text"
            className="kiosk-input wayfinding-search"
            placeholder={w.searchPlaceholder}
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            aria-label={w.searchPlaceholder}
            ref={searchInputRef}
            onFocus={() => setKeyboardOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setKeyboardOpen(false);
            }}
          />
        </div>
        {search.trim() && (
          <div className="results-panel overlay-panel">
            {allItems.length === 0 ? (
              <p className="no-results">
                {w.noResults} &quot;{search}&quot;
              </p>
            ) : (
              <ul className="results-list">
                {allItems.map((item) => (
                  <li key={`${item._type}-${item.id}`}>
                    <button
                      type="button"
                      className="result-item clickable"
                      onClick={() => handleSelect(item)}
                    >
                      {item._type === "room" && (
                        <>
                          <strong>{item.name}</strong> — {item.description} (
                          {w.floor} {item.floor}, {item.building})
                        </>
                      )}
                      {item._type === "class" && (
                        <>
                          <strong>{item.code}</strong> {item.title} —{" "}
                          {item.room}, {item.time}
                          {"accessCardRequired" in item &&
                            item.accessCardRequired && (
                              <span className="access-badge">
                                <AccessIcon /> {w.accessRequired}
                              </span>
                            )}
                        </>
                      )}
                      {item._type === "person" && (
                        <>
                          <strong>{item.name}</strong> — {item.role},{" "}
                          {w.office}: {item.office}
                        </>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <KioskOnScreenKeyboard
        lang={lang}
        open={keyboardOpen}
        closeLabel={w.keyboardClose}
        onClose={() => setKeyboardOpen(false)}
        onKey={(k) => {
          if (k.kind === "enter") {
            setKeyboardOpen(false);
            return;
          }
          if (k.kind === "backspace") {
            backspaceAtCursor();
            return;
          }
          if (k.kind === "space") {
            insertTextAtCursor(" ");
            return;
          }
          if (k.kind === "char") {
            insertTextAtCursor(k.value);
          }
        }}
      />
    </div>
  );
}
