import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PRIORITY_COLORS = {
  HIGH:   { bg: "#FEF2F2", text: "#991B1B", dot: "#DC2626" },
  MEDIUM: { bg: "#FFFBEB", text: "#92400E", dot: "#D97706" },
  LOW:    { bg: "#F0FDF4", text: "#166534", dot: "#16A34A" },
};

const STATUS_ICONS = {
  TODO:        "⬜",
  IN_PROGRESS: "🔵",
  DONE:        "✅",
};

function Spinner() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round"
      style={{ animation: "spin 0.8s linear infinite", display: "inline-block" }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
    </svg>
  );
}

function FieldRow({ label, value, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.06em",
        textTransform: "uppercase", color: "#6B7280" }}>
        {label}
      </label>
      {children || (
        <div style={{ fontSize: 15, color: "#111827", lineHeight: 1.6 }}>{value}</div>
      )}
    </div>
  );
}

function PriorityBadge({ priority }) {
  const c = PRIORITY_COLORS[priority] || PRIORITY_COLORS.MEDIUM;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      background: c.bg, color: c.text,
      fontSize: 13, fontWeight: 600,
      padding: "4px 12px", borderRadius: 20,
    }}>
      <span style={{ width: 8, height: 8, borderRadius: "50%",
        background: c.dot, display: "inline-block" }} />
      {priority}
    </span>
  );
}

export default function AiGenerateTask() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Editable fields after generation
  const [editDesc, setEditDesc] = useState("");
  const [editPriority, setEditPriority] = useState("MEDIUM");
  const [editStatus, setEditStatus] = useState("TODO");
  const [editDueDate, setEditDueDate] = useState("");
  const [editEffort, setEditEffort] = useState("");

  const handleGenerate = async () => {
    if (!title.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:8080/users/tasks/generate",
        { title },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // response.data is what your backend returns — adapt field names if needed
      const parsed = response.data;

      setResult(parsed);
      setEditDesc(parsed.description || "");
      setEditPriority(parsed.priority || "MEDIUM");
      setEditStatus(parsed.status || "TODO");
      setEditDueDate(parsed.dueDate || "");
      setEditEffort(parsed.effort || parsed.estimatedEffort || "");
    } catch (e) {
      console.error("Generate error:", e);
      setError(
        e.response?.data?.message ||
        "Failed to generate task details. Check your backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:8080/users/tasks",
        {
          title,
          description: editDesc,
          priority: editPriority,
          status: editStatus,
          dueDate: editDueDate,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/dashboard");
    } catch (e) {
      setError("Failed to save task. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #F8F7FF 0%, #EEF2FF 100%)",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      padding: "40px 16px",
    }}>

      {/* Header */}
      <div style={{ maxWidth: 680, margin: "0 auto 32px" }}>
        <button onClick={() => navigate("/dashboard")}
          style={{ background: "none", border: "none", cursor: "pointer",
            color: "#6366F1", fontSize: 14, fontWeight: 500,
            display: "flex", alignItems: "center", gap: 6, padding: 0 }}>
          ← Back to Dashboard
        </button>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto" }}>

        {/* Title card */}
        <div style={{
          background: "#fff", borderRadius: 20,
          boxShadow: "0 4px 24px rgba(99,102,241,0.10)",
          padding: "36px 40px", marginBottom: 24,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22,
            }}>✨</div>
            <div>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#111827" }}>
                AI Task Generator
              </h1>
              <p style={{ margin: 0, fontSize: 14, color: "#6B7280" }}>
                Enter a task title and let AI fill in the details
              </p>
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600,
              color: "#374151", marginBottom: 8, letterSpacing: "0.04em",
              textTransform: "uppercase" }}>
              Task Title
            </label>
            <div style={{ display: "flex", gap: 12 }}>
              <input
                type="text"
                placeholder="e.g. Prepare client presentation"
                value={title}
                onChange={e => setTitle(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleGenerate()}
                style={{
                  flex: 1, border: "1.5px solid #E5E7EB",
                  borderRadius: 12, padding: "12px 16px",
                  fontSize: 15, outline: "none", color: "#111827",
                  transition: "border-color 0.2s",
                }}
                onFocus={e => e.target.style.borderColor = "#6366F1"}
                onBlur={e => e.target.style.borderColor = "#E5E7EB"}
              />
              <button
                onClick={handleGenerate}
                disabled={loading || !title.trim()}
                style={{
                  background: loading || !title.trim()
                    ? "#A5B4FC"
                    : "linear-gradient(135deg, #6366F1, #8B5CF6)",
                  color: "#fff", border: "none", borderRadius: 12,
                  padding: "12px 24px", fontSize: 15, fontWeight: 600,
                  cursor: loading || !title.trim() ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", gap: 8,
                  minWidth: 130, justifyContent: "center",
                  transition: "opacity 0.2s",
                }}>
                {loading ? <><Spinner /> Generating…</> : "✨ Generate"}
              </button>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div style={{
            background: "#FEF2F2", border: "1px solid #FECACA",
            borderRadius: 12, padding: "14px 18px",
            color: "#991B1B", fontSize: 14, marginBottom: 24,
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div style={{ background: "#fff", borderRadius: 20,
            boxShadow: "0 4px 24px rgba(99,102,241,0.08)",
            padding: "32px 40px" }}>
            {[80, 60, 40, 50].map((w, i) => (
              <div key={i} style={{
                height: 16, borderRadius: 8, marginBottom: 16,
                background: "linear-gradient(90deg, #F3F4F6 25%, #E9EAEF 50%, #F3F4F6 75%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.5s infinite",
                width: `${w}%`,
              }} />
            ))}
            <style>{`@keyframes shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }`}</style>
          </div>
        )}

        {/* Result card */}
        {result && !loading && (
          <div style={{
            background: "#fff", borderRadius: 20,
            boxShadow: "0 4px 24px rgba(99,102,241,0.10)",
            overflow: "hidden",
          }}>
            {/* Card header */}
            <div style={{
              background: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",
              padding: "20px 40px",
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <span style={{ fontSize: 18 }}>🤖</span>
              <span style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
                AI-Generated Task Details
              </span>
              <span style={{ marginLeft: "auto", background: "rgba(255,255,255,0.2)",
                color: "#fff", fontSize: 12, padding: "3px 10px", borderRadius: 20,
                fontWeight: 500 }}>
                Editable
              </span>
            </div>

            <div style={{ padding: "32px 40px", display: "grid", gap: 28 }}>

              {/* Description */}
              <FieldRow label="Description">
                <textarea
                  value={editDesc}
                  onChange={e => setEditDesc(e.target.value)}
                  rows={3}
                  style={{
                    width: "100%", border: "1.5px solid #E5E7EB",
                    borderRadius: 10, padding: "10px 14px",
                    fontSize: 14, color: "#111827", resize: "vertical",
                    fontFamily: "inherit", lineHeight: 1.6, outline: "none",
                    boxSizing: "border-box",
                  }}
                  onFocus={e => e.target.style.borderColor = "#6366F1"}
                  onBlur={e => e.target.style.borderColor = "#E5E7EB"}
                />
              </FieldRow>

              {/* 3-column grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>

                <FieldRow label="Priority">
                  <select
                    value={editPriority}
                    onChange={e => setEditPriority(e.target.value)}
                    style={{ border: "1.5px solid #E5E7EB", borderRadius: 10,
                      padding: "8px 12px", fontSize: 14, color: "#111827",
                      background: "#fff", outline: "none", cursor: "pointer" }}>
                    <option value="HIGH">🔴 HIGH</option>
                    <option value="MEDIUM">🟡 MEDIUM</option>
                    <option value="LOW">🟢 LOW</option>
                  </select>
                </FieldRow>

                <FieldRow label="Status">
                  <select
                    value={editStatus}
                    onChange={e => setEditStatus(e.target.value)}
                    style={{ border: "1.5px solid #E5E7EB", borderRadius: 10,
                      padding: "8px 12px", fontSize: 14, color: "#111827",
                      background: "#fff", outline: "none", cursor: "pointer" }}>
                    <option value="TODO">⬜ TODO</option>
                    <option value="IN_PROGRESS">🔵 IN PROGRESS</option>
                    <option value="DONE">✅ DONE</option>
                  </select>
                </FieldRow>

                <FieldRow label="Due Date">
                  <input
                    type="date"
                    value={editDueDate}
                    onChange={e => setEditDueDate(e.target.value)}
                    style={{ border: "1.5px solid #E5E7EB", borderRadius: 10,
                      padding: "8px 12px", fontSize: 14, color: "#111827",
                      background: "#fff", outline: "none" }} />
                </FieldRow>

              </div>

              {/* Estimated time + effort */}
              <div style={{
                background: "#F5F3FF", borderRadius: 12,
                padding: "16px 20px",
                display: "flex", alignItems: "flex-start", gap: 14,
              }}>
                <div style={{ fontSize: 28, lineHeight: 1 }}>⏱️</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#6B7280",
                    textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>
                    AI Effort Estimate
                  </div>
                  <div style={{ fontSize: 15, color: "#374151", lineHeight: 1.5 }}>
                    <strong style={{ color: "#6366F1" }}>
                      ~{result.estimatedHours}h
                    </strong>
                    {" "}— {editEffort}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div style={{ display: "flex", gap: 12, paddingTop: 4 }}>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  style={{
                    flex: 1, background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                    color: "#fff", border: "none", borderRadius: 12,
                    padding: "14px", fontSize: 15, fontWeight: 600,
                    cursor: saving ? "not-allowed" : "pointer",
                    display: "flex", alignItems: "center",
                    justifyContent: "center", gap: 8,
                  }}>
                  {saving ? <><Spinner /> Saving…</> : "✅ Add Task to Dashboard"}
                </button>
                <button
                  onClick={() => { setResult(null); setTitle(""); }}
                  style={{
                    background: "#F3F4F6", color: "#374151",
                    border: "none", borderRadius: 12,
                    padding: "14px 20px", fontSize: 15, fontWeight: 500,
                    cursor: "pointer",
                  }}>
                  🔄 Reset
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
