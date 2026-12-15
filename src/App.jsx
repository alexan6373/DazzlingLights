import React, { useMemo, useState } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  CarFront,
  ChevronDown,
  Clock3,
  Heart,
  LocateFixed,
  MapPin,
  Menu,
  Navigation,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from "lucide-react";

const displays = [
  {
    id: 1,
    name: "The Winter Wonderland",
    address: "1248 Maplewood Ave",
    distance: "0.4 mi",
    rating: "4.9",
    tag: "Fan favorite",
    color: "gold",
    image: "wonderland",
    hours: "5:30 PM – 10 PM",
    description: "A whole-block spectacle with synchronized music and a walk-through snow village.",
  },
  {
    id: 2,
    name: "Candy Cane Lane",
    address: "3800 Oak Street",
    distance: "1.2 mi",
    rating: "4.8",
    tag: "Walk-through",
    color: "red",
    image: "candy",
    hours: "6 PM – 9:30 PM",
    description: "A cozy neighborhood tradition, complete with candy-cane arches and cocoa.",
  },
  {
    id: 3,
    name: "The North Pole House",
    address: "59 Hollyberry Court",
    distance: "2.1 mi",
    rating: "4.7",
    tag: "Music synced",
    color: "green",
    image: "northpole",
    hours: "5 PM – 11 PM",
    description: "Tune your radio to 98.7 FM for a light show set to holiday classics.",
  },
];

function DisplayCard({ display, onSelect, isSelected }) {
  return (
    <button
      className={`display-card ${isSelected ? "selected" : ""}`}
      onClick={() => onSelect(display)}
      type="button"
    >
      <span className={`card-art ${display.image}`} aria-hidden="true">
        <span className="art-glow" />
        <span className="art-house">
          <span className="art-roof" />
          <span className="art-window window-one" />
          <span className="art-window window-two" />
          <span className="art-door" />
        </span>
        <span className="art-tree tree-one">✦</span>
        <span className="art-tree tree-two">✦</span>
        <span className={`tag ${display.color}`}>{display.tag}</span>
        <span className="distance">{display.distance}</span>
      </span>
      <span className="card-content">
        <span className="card-title-row">
          <strong>{display.name}</strong>
          <span className="rating"><Star size={13} fill="currentColor" /> {display.rating}</span>
        </span>
        <span className="card-address"><MapPin size={13} /> {display.address}</span>
      </span>
    </button>
  );
}

function MapPlaceholder({ displays, selectedDisplay, onSelect, onLocate }) {
  return (
    <section className="map-panel" aria-label="Map of nearby holiday light displays">
      <div className="map-canvas">
        <div className="map-grid" />
        <svg className="map-roads" viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden="true">
          <path className="road minor" d="M-50 150 C180 180 250 65 470 110 S760 205 1050 120" />
          <path className="road minor" d="M-30 470 C170 410 260 555 465 500 S770 370 1040 440" />
          <path className="road minor" d="M180 -40 C140 180 270 250 230 420 S120 650 205 850" />
          <path className="road minor" d="M710 -30 C660 140 750 240 700 400 S790 600 740 840" />
          <path className="road major" d="M-30 675 C240 595 360 620 545 465 S820 210 1030 230" />
          <path className="road major" d="M420 -30 C385 170 480 270 445 420 S450 650 520 830" />
          <path className="road river" d="M-20 305 C160 270 240 355 355 330 S560 230 680 300 S880 395 1030 350" />
        </svg>
        <span className="map-label label-park">Pinewood Park</span>
        <span className="map-label label-district">OLD TOWN</span>
        <span className="map-label label-water">Willow Creek</span>
        <span className="map-label label-plaza">Maple Plaza</span>
        <div className="you-are-here"><span /><small>You are here</small></div>
        {displays.map((display, index) => (
          <button
            aria-label={`Select ${display.name}`}
            className={`map-pin pin-${index + 1} ${selectedDisplay?.id === display.id ? "active" : ""}`}
            key={display.id}
            onClick={() => onSelect(display)}
            type="button"
          >
            <span className="pin-icon"><Sparkles size={16} fill="currentColor" /></span>
            <span className="pin-tip" />
          </button>
        ))}
        <div className="map-credit">Map preview · Displays are illustrative</div>
      </div>
      <div className="map-search">
        <div className="map-search-icon"><MapPin size={18} /></div>
        <div>
          <span className="map-search-label">EXPLORING NEAR</span>
          <strong>Portland, Oregon</strong>
        </div>
        <ChevronDown size={17} className="search-chevron" />
      </div>
      <div className="map-controls">
        <button type="button" aria-label="Locate me" onClick={onLocate}><LocateFixed size={18} /></button>
        <span className="control-divider" />
        <button type="button" aria-label="Zoom in">+</button>
        <button type="button" aria-label="Zoom out">−</button>
      </div>
      <div className="map-legend"><span className="legend-dot" /> {displays.length} displays nearby</div>
      {selectedDisplay && (
        <div className="map-popup">
          <button className="popup-close" onClick={() => onSelect(null)} type="button" aria-label="Close preview"><X size={15} /></button>
          <span className="popup-kicker"><Sparkles size={12} /> LIGHT DISPLAY</span>
          <strong>{selectedDisplay.name}</strong>
          <span><MapPin size={13} /> {selectedDisplay.address}</span>
          <span><Clock3 size={13} /> {selectedDisplay.hours}</span>
          <button className="popup-directions" type="button">View details <ArrowRight size={14} /></button>
        </div>
      )}
    </section>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedDisplay, setSelectedDisplay] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All displays");
  const [saved, setSaved] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredDisplays = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    return displays.filter((display) => {
      const matchesSearch = `${display.name} ${display.address} ${display.tag}`.toLowerCase().includes(searchTerm);
      const matchesFilter = activeFilter === "All displays" || display.tag === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [query, activeFilter]);

  const handleLocate = () => {
    setSelectedDisplay(null);
    setActiveFilter("All displays");
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Dazzling Lights home">
          <span className="brand-mark"><Sparkles size={21} fill="currentColor" /></span>
          <span>Dazzling<span className="brand-light">Lights</span></span>
        </a>
        <nav className={`top-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          <a className="nav-active" href="#explore">Explore</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">Our story</a>
        </nav>
        <div className="header-actions">
          <button className={`saved-button ${saved ? "is-saved" : ""}`} onClick={() => setSaved(!saved)} type="button">
            <Heart size={16} fill={saved ? "currentColor" : "none"} />
            <span>{saved ? "Saved" : "Saved lights"}</span>
          </button>
          <button className="share-button" type="button">Share a display <ArrowRight size={15} /></button>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} type="button" aria-label="Toggle menu">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="intro" id="explore">
        <div className="intro-copy">
          <div className="eyebrow"><span className="eyebrow-star">✳</span> THE SEASON OF WONDER IS HERE</div>
          <h1>Find the <em>magic</em><br />around the corner.</h1>
          <p>Discover the neighborhood light displays that make the holidays feel like the holidays.</p>
        </div>
        <div className="season-note">
          <span className="season-icon"><Sparkles size={19} /></span>
          <div><strong>Make a little magic</strong><span>One bright stop at a time.</span></div>
        </div>
      </section>

      <section className="explorer" aria-label="Explore nearby displays">
        <aside className="sidebar">
          <div className="sidebar-heading">
            <div><span className="section-eyebrow">YOUR NEIGHBORHOOD GUIDE</span><h2>Lights near you <span>✦</span></h2></div>
            <button className="sort-button" type="button"><ArrowDownUp size={14} /> <span>Nearby</span></button>
          </div>
          <label className="search-box">
            <Search size={17} />
            <input
              aria-label="Search displays or addresses"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search displays or addresses"
              value={query}
            />
            <button type="button" aria-label="Search options"><SlidersHorizontal size={16} /></button>
          </label>
          <div className="filter-row">
            {["All displays", "Walk-through", "Music synced"].map((filter) => (
              <button
                className={`filter-chip ${activeFilter === filter ? "active" : ""}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="results-heading">
            <span>{filteredDisplays.length} DISPLAYS TO EXPLORE</span>
            <button type="button">View list <ArrowRight size={13} /></button>
          </div>
          <div className="display-list">
            {filteredDisplays.length ? filteredDisplays.map((display) => (
              <DisplayCard
                display={display}
                isSelected={selectedDisplay?.id === display.id}
                key={display.id}
                onSelect={setSelectedDisplay}
              />
            )) : (
              <div className="empty-state">
                <span>✦</span>
                <strong>No lights found just yet</strong>
                <p>Try a different search or explore all displays.</p>
                <button onClick={() => { setQuery(""); setActiveFilter("All displays"); }} type="button">Clear filters</button>
              </div>
            )}
          </div>
          <div className="sidebar-footer">
            <span className="footer-spark">✳</span>
            <span>Know a home that lights up the block?</span>
            <button type="button">Add it <ArrowRight size={13} /></button>
          </div>
        </aside>

        <MapPlaceholder
          displays={filteredDisplays}
          onLocate={handleLocate}
          onSelect={setSelectedDisplay}
          selectedDisplay={selectedDisplay}
        />
      </section>
      <footer className="page-footer">
        <span>Made for the magic of the season <span className="footer-heart">♥</span></span>
        <span><CarFront size={14} /> Be kind, drive slow, spread cheer.</span>
      </footer>
    </main>
  );
}
