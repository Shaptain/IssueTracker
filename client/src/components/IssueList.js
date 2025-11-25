import React, { useEffect, useState } from "react";
import axios from "axios";

export default function IssueList({ filter }) {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchIssues = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/issues");
      setIssues(res.data || []);
    } catch (e) {
      console.error(e);
      setIssues([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchIssues(); }, []);

  const deleteIssue = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/issues/${id}`);
      setIssues((prev) => prev.filter(i => i._id !== id));
    } catch (e) { console.error(e); }
  };

  // client-side filtering
  const filtered = issues.filter(issue => {
    const statusOK = filter.status === "All" || issue.status === filter.status;
    const ownerOK = !filter.owner || `${issue.title} ${issue.owner}`.toLowerCase().includes(filter.owner.toLowerCase());
    return statusOK && ownerOK;
  });

  if (loading) return <div style={{textAlign:"center", color:"#666"}}>Loading issues…</div>;

  return (
    <div>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12}}>
        <h2 style={{margin:0}}>Issues</h2>
        <div style={{color:"#8a8a8a", fontSize:13}}>{filtered.length} results</div>
      </div>

      <div className="issues-grid">
        {filtered.length === 0 && <div style={{color:"#777", gridColumn:"1/-1"}}>No issues — add the first one!</div>}
        {filtered.map(issue => (
          <div className="issue-card" key={issue._id}>
            <div className="title">
              <div>
                <div className="issue-title">{issue.title}</div>
                <div className="issue-meta">Owner: {issue.owner} • Created: {new Date(issue.createdAt).toLocaleDateString()}</div>
              </div>
              <div className="badge">{issue.status}</div>
            </div>

            <div className="meta-row">
              <div style={{fontSize:13, color:"#444"}}>Effort: {issue.effort ?? "—"} days</div>
              <div style={{fontSize:13, color:"#666"}}>Due: {issue.dueDate || "—"}</div>
            </div>

            <div className="controls">
              <button className="btn">Edit</button>
              <button className="btn danger" onClick={() => deleteIssue(issue._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
