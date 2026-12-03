import { useState } from "react";
import "./App.css";

const Icon = ({ name, size = 20, strokeWidth = 2 }) => {
  const paths = {
    home: <><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10h13V10" /><path d="M9.5 20v-6h5v6" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" /><path d="M9 3v15M15 6v15" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    arrowRight: <path d="M5 12h14m-5-5 5 5-5 5" />,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
};

const schedule = [
  { time: "9:00", period: "AM", title: "Calculus II", location: "Science Hall · Room 112", status: "Completed" },
  { time: "11:00", period: "AM", title: "Introduction to Computer Science", location: "Engineering Hall · Room 204", status: "Next class" },
  { time: "2:30", period: "PM", title: "Academic Writing", location: "Humanities · Room 318", status: "Upcoming" },
];

function Header({ view, setView }) {
  const items = [
    ["today", "Today", "home"],
    ["map", "Campus Map", "map"],
    ["classes", "My Classes", "calendar"],
  ];
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button className="brand" onClick={() => setView("today")} aria-label="Go to Today">
          <span className="brand-mark"><span /></span>
          <span>UniFlow</span>
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {items.map(([key, label, icon]) => (
            <button key={key} className={view === key ? "nav-link active" : "nav-link"} onClick={() => setView(key)}>
              <Icon name={icon} size={17} />{label}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Notifications"><Icon name="bell" size={18} /><span /></button>
          <button className="avatar" aria-label="Open profile">NN</button>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {items.map(([key, label, icon]) => (
          <button key={key} className={view === key ? "mobile-nav-item active" : "mobile-nav-item"} onClick={() => setView(key)}>
            <Icon name={icon} size={20} /><span>{label}</span>
          </button>
        ))}
      </nav>
    </header>
  );
}

function ArrivalView({ setView }) {
  const steps = [
    ["Entered the main building", "Use the east entrance beside the blue Engineering sign."],
    ["Reached the second floor", "Take the lift straight ahead from the entrance."],
    ["Arrived at Room 204", "Room 204 is the second door on the left."],
  ];
  return (
    <main className="arrival-shell">
      <section className="arrival-page" aria-labelledby="arrival-heading">
        <div className="page-header">
          <button className="back-action" onClick={() => setView("today")} aria-label="Back to Today"><Icon name="chevronLeft" size={20} /></button>
          <span>You’ve arrived</span>
        </div>
        <div className="arrival-content">
          <div className="arrival-heading">
            <div className="confirmation"><Icon name="check" size={24} strokeWidth={2.5} /></div>
            <h1 id="arrival-heading">You're at room 204.</h1>
            <p>You are at your destination. You're ready for your next class.</p>
          </div>

          <article className="floor-card">
            <div className="floor-card-header">
              <h2>Floor 2 · East wing</h2>
              <span className="status-pill">Room reached</span>
            </div>
            <div className="floor-map" aria-label="Floor 2 schematic map showing Room 204">
              <div className="hallway" />
              <div className="room room-lift">Lift</div>
              <div className="room room-202">202</div>
              <div className="room room-204 active-room">204</div>
              <div className="room room-stairs">Stairs</div>
              <div className="room room-201">201</div>
              <div className="room room-203">203</div>
              <svg className="route-line" viewBox="0 0 193 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 9H191" fill="none" stroke="#315CE7" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 5" />
              </svg>
              <span className="arrival-marker" />
            </div>
            <p className="floor-note">Room 204 is on your left after the lift, opposite room 203.</p>
          </article>

          <section className="guidance" aria-labelledby="guidance-heading">
            <h2 id="guidance-heading">From the entrance to your room</h2>
            {steps.map(([title, text]) => (
              <div className="step" key={title}>
                <div className="step-check"><Icon name="check" size={15} strokeWidth={2.5} /></div>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </section>

          <article className="reminder-card">
            <div className="reminder-icon"><Icon name="clock" size={20} /></div>
            <div><h2>Introduction to Computer Science</h2><p>Room 204 · 11:00 AM · Ready for your next class</p></div>
          </article>
        </div>
        <div className="arrival-footer">
          <button className="primary-button" onClick={() => setView("today")}>Back to Today <Icon name="home" size={18} /></button>
        </div>
      </section>
    </main>
  );
}

function TodayView({ setView }) {
  return (
    <main className="dashboard page-width">
      <section className="welcome-row">
        <div><p className="eyebrow">Tuesday, October 22</p><h1>Good morning, Nurdaulet</h1><p>You have 3 classes today and 1 class starting soon.</p></div>
        <button className="secondary-button" onClick={() => setView("map")}><Icon name="map" size={18} />Open campus map</button>
      </section>
      <section className="dashboard-grid">
        <article className="card schedule-card">
          <div className="card-heading"><div><p className="eyebrow">TODAY</p><h2>Your schedule</h2></div><button className="text-button" onClick={() => setView("classes")}>View all <Icon name="arrowRight" size={16} /></button></div>
          <div className="schedule-list">
            {schedule.map((item) => (
              <button className="schedule-row" key={item.title} onClick={() => item.status === "Next class" ? setView("map") : setView("classes")}>
                <div className="time-column"><strong>{item.time}</strong><span>{item.period}</span></div>
                <div className="schedule-details"><span className={item.status === "Next class" ? "class-status next" : "class-status"}>{item.status}</span><h3>{item.title}</h3><p>{item.location}</p></div>
                <Icon name="chevronLeft" size={18} />
              </button>
            ))}
          </div>
        </article>
        <div className="dashboard-side">
          <article className="card progress-card">
            <div className="card-heading"><div><p className="eyebrow">ARRIVAL</p><h2>Navigation progress</h2></div><strong>3/3</strong></div>
            <div className="progress-track"><span /></div>
            <p>You've completed every step to your classroom.</p>
            <button className="text-button" onClick={() => setView("arrival")}>Review route <Icon name="arrowRight" size={16} /></button>
          </article>
          <article className="card next-class-card">
            <p className="eyebrow">NEXT CLASS</p><h2>Introduction to Computer Science</h2>
            <p><Icon name="clock" size={16} />11:00 AM · 75 min</p><p><Icon name="pin" size={16} />Engineering Hall · Room 204</p>
            <button className="primary-button" onClick={() => setView("arrival")}>View arrival <Icon name="arrowRight" size={17} /></button>
          </article>
        </div>
      </section>
    </main>
  );
}

function CampusMap({ setView }) {
  const [floor, setFloor] = useState("2");
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const rooms = ["101", "112", "204", "318"];
  const search = (event) => {
    event.preventDefault();
    const normalized = query.trim().replace(/^room\s*/i, "");
    if (normalized && rooms.includes(normalized)) setMessage(`Room ${normalized} found. Route preview updated.`);
    else setMessage(query.trim() ? `We couldn't find "${query.trim()}". Try 204 or 112.` : "Enter a room number to search.");
  };
  return (
    <main className="dashboard page-width map-page">
      <div className="page-heading"><div><p className="eyebrow">CAMPUS</p><h1>Find your classroom</h1></div></div>
      <section className="map-toolbar">
        <form className="search-box" onSubmit={search}>
          <Icon name="search" size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by room number" aria-label="Search for a classroom" />
          <button type="submit">Search</button>
        </form>
        <div className="floor-selector" aria-label="Floor selector">
          {[1, 2, 3].map((number) => <button key={number} className={floor === String(number) ? "active" : ""} onClick={() => setFloor(String(number))}>Floor {number}</button>)}
        </div>
      </section>
      {message && <p className="search-message" role="status">{message}</p>}
      <section className="campus-layout">
        <article className="campus-map-card">
          <div className="campus-schematic" aria-label={`Campus schematic for floor ${floor}`}>
            <div className="building engineering"><span>Engineering Hall</span></div>
            <div className="building science"><span>Science Hall</span></div>
            <div className="building humanities"><span>Humanities</span></div>
            <div className="building library"><span>Library</span></div>
            <div className="campus-route" />
            <div className="map-start"><span /></div>
            <button className="map-marker" aria-label="Selected destination: Room 204">204</button>
          </div>
        </article>
        <aside className="route-card card">
          <p className="eyebrow">ROUTE PREVIEW</p><h2>Engineering Hall</h2><p>Floor {floor} · East wing</p>
          <div className="route-summary"><span className="route-dot" /><div><strong>Room 204</strong><span>Approximately 6 minutes</span></div></div>
          <button className="primary-button" onClick={() => setView("arrival")}>Start indoor route <Icon name="arrowRight" size={17} /></button>
        </aside>
      </section>
    </main>
  );
}

function ClassesView({ setView }) {
  return (
    <main className="dashboard page-width classes-page">
      <div className="page-heading"><div><p className="eyebrow">YOUR WEEK</p><h1>My Classes</h1></div></div>
      <section className="class-grid">
        {schedule.map((item, index) => (
          <article className="card class-card" key={item.title}>
            <span className={item.status === "Next class" ? "class-status next" : "class-status"}>{item.status}</span>
            <h2>{item.title}</h2><p>{item.location}</p><p>{item.time} {item.period} · 75 min</p>
            <button className="secondary-button" onClick={() => setView(index === 1 ? "arrival" : "map")}>{index === 1 ? "View classroom" : "Find on campus"}<Icon name="arrowRight" size={16} /></button>
          </article>
        ))}
      </section>
    </main>
  );
}

export default function App() {
  const [view, setView] = useState("today");
  return (
    <>
       <Header view={view} setView={setView} />
      {view === "arrival" && <ArrivalView setView={setView} />}
      {view === "today" && <TodayView setView={setView} />}
      {view === "map" && <CampusMap setView={setView} />}
      {view === "classes" && <ClassesView setView={setView} />}
    </>
  );
}
