import React, { useState } from "react";
import axios from "axios";

export default function IssueForm({ onClose }) {
  const [form, setForm] = useState({
    title: "",
    owner: "",
    status: "New",
    effort: "",
    dueDate: ""
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/issues", form);
      // naive refresh — reload page (simplest)
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Failed to create issue");
    }
  };

  return (
    <div className="form-modal" onClick={onClose}>
      <div className="form-card" onClick={(e) => e.stopPropagation()}>
        <h3 style={{marginTop:0}}>Create a new issue</h3>

        <div className="form-row">
          <input placeholder="Title" value={form.title}
            onChange={(e)=>setForm({...form,title:e.target.value})} />
        </div>

        <div className="form-row">
          <input placeholder="Owner" value={form.owner}
            onChange={(e)=>setForm({...form,owner:e.target.value})} />
          <select value={form.status} onChange={(e)=>setForm({...form,status:e.target.value})}>
            <option>New</option><option>Open</option><option>Closed</option>
          </select>
        </div>

        <div className="form-row">
          <input type="number" placeholder="Effort (days)" value={form.effort}
            onChange={(e)=>setForm({...form,effort:e.target.value})} />
          <input type="date" value={form.dueDate}
            onChange={(e)=>setForm({...form,dueDate:e.target.value})} />
        </div>

        <div className="form-actions">
          <button className="cancel" onClick={onClose}>Cancel</button>
          <button className="primary-btn" onClick={submit}>Create</button>
        </div>
      </div>
    </div>
  );
}
