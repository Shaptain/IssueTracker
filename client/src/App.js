import React, { useState } from "react";
import IssueList from "./components/IssueList";
import IssueForm from "./components/IssueForm";
import "./styles.css";
import './App.css';


const heroUrlLocal = "/mnt/data/1f8cb68b-81f1-40a7-925b-b5056cc4db12.png";
const heroUrlPublic = "/hero.png"; // recommended: put image at client/public/hero.png

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState({ status: "All", owner: "" });

  return (
    <div className="app-root">
      <header
        className="hero"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.65), rgba(255,255,255,0.65)), url(${heroUrlPublic})`
          // If you prefer the local path, replace url(${heroUrlPublic}) with url(${heroUrlLocal})
        }}
      >
        <div className="hero-inner">
          <div className="brand">
            <div className="logo">IT</div>
            <h1>IssueTracker</h1>
          </div>

          <div className="hero-actions">
            <div className="search-row">
              <input
                className="search"
                placeholder="Search title or owner..."
                value={filter.owner}
                onChange={(e) => setFilter({ ...filter, owner: e.target.value })}
              />
              <select
                className="status-select"
                value={filter.status}
                onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              >
                <option value="All">All status</option>
                <option value="New">New</option>
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
              </select>

              <button className="primary-btn" onClick={() => setShowForm(true)}>
                + New Issue
              </button>
            </div>
            <p className="hero-sub"></p>
          </div>
        </div>
      </header>

      <main className="main-content">
        <IssueList filter={filter} />
      </main>

      {showForm && <IssueForm onClose={() => setShowForm(false)} />}
    </div>
  );
}
