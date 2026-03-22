import { useState, useMemo } from "react";
import { getRooms, getPeople, getClasses, getMapData } from "../data/mockData";
//import { BuildingMap } from "./BuildingMap";
import FloorMap from "./FloorMap";
import { AccessIcon } from "./AccessIcon";
import type { translations } from "../translations";
import type { Lang } from "../translations";

const mapRooms = getMapData().rooms;

interface WayfindingProps {
  t: (typeof translations)[Lang];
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

function canShowOnMap(
  roomName: string | null,
): roomName is keyof typeof mapRooms {
  return Boolean(roomName && mapRooms[roomName as keyof typeof mapRooms]);
}

type SearchItem =
  | (ReturnType<typeof getRooms>[number] & { _type: "room" })
  | (ReturnType<typeof getPeople>[number] & { _type: "person" })
  | (ReturnType<typeof getClasses>[number] & { _type: "class" });

export function Wayfinding({ t }: WayfindingProps) {
  const [search, setSearch] = useState("");
  const [destinationRoom, setDestinationRoom] = useState<string | null>(null);
  const [destinationAccessCard, setDestinationAccessCard] = useState(false);
  const w = t.wayfinding;

  const rooms = getRooms();
  const people = getPeople();
  const classes = getClasses();

  const allItems = useMemo(() => {
    const s = search.trim().toLowerCase();
    if (!s) return [];
    const out: SearchItem[] = [];
    rooms.forEach((r) => {
      const str = Object.values(r).join(" ").toLowerCase();
      if (str.includes(s)) out.push({ ...r, _type: "room" });
    });
    classes.forEach((c) => {
      const str = Object.values(c).join(" ").toLowerCase();
      if (str.includes(s)) out.push({ ...c, _type: "class" });
    });
    people.forEach((p) => {
      const str = Object.values(p).join(" ").toLowerCase();
      if (str.includes(s)) out.push({ ...p, _type: "person" });
    });
    return out;
  }, [search, rooms, classes, people]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    if (!value.trim()) {
      setDestinationRoom(null);
      setDestinationAccessCard(false);
    }
  };

  const handleSelect = (item: SearchItem) => {
    const roomName = getRoomName(item, item._type);
    if (canShowOnMap(roomName)) {
      setDestinationRoom(roomName);
      setDestinationAccessCard(
        item._type === "class" && item.accessCardRequired === true,
      );
    }
  };

  return (
    <div className="wayfinding-screen">
      <div className="map-container">
        <FloorMap
          destinationRoom={destinationRoom}
          onClick={(roomId: string) => setDestinationRoom(roomId)}
        />
      </div>
      <div className="wayfinding-overlay">
        {destinationRoom && (
          <p className="direction-hint">
            {w.directingTo} <strong>{destinationRoom}</strong>
            {destinationAccessCard && (
              <span className="access-badge">
                <AccessIcon /> {w.accessRequired}
              </span>
            )}
          </p>
        )}
        <div className="search-row">
          <input
            type="text"
            className="kiosk-input wayfinding-search"
            placeholder={w.searchPlaceholder}
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            aria-label="Search"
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
                          <strong>{item.name}</strong> — {item.role}, {w.office}
                          : {item.office}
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
    </div>
  );
}
