// src/components/AuditTrailModal.jsx
import { useState, useEffect } from "react";
import axios from "axios";

function AuditTrailModal({ task, onClose }) {
  const [logs, setLogs] = useState([]);
  const [verified, setVerified] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAuditTrail();
  }, []);

  const fetchAuditTrail = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const [logsRes, verifyRes] = await Promise.all([
        axios.get(`http://localhost:8080/users/tasks/${task.id}/audit`, { headers }),
        axios.get(`http://localhost:8080/users/tasks/${task.id}/verify`, { headers }),
      ]);

      setLogs(logsRes.data);
      setVerified(verifyRes.data); // true or false
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const actionColors = {
    CREATE: "bg-green-100 text-green-800",
    UPDATE: "bg-blue-100 text-blue-800",
    DELETE: "bg-red-100 text-red-800",
  };

  return (
    // Backdrop
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      {/* Modal — stop click propagation so backdrop click doesn't close when clicking inside */}
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-xl mx-4 max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b flex justify-between items-start">
          <div>
            <h2 className="text-lg font-semibold">Audit Trail</h2>
            <p className="text-sm text-gray-500 mt-0.5">"{task.title}"</p>
          </div>
          {verified !== null && (
            <span
              className={`flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full ${
                verified
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {verified ? "✅ Chain verified" : "⚠️ Tampered!"}
            </span>
          )}
        </div>

        {/* Body — scrollable */}
        <div className="p-5 overflow-y-auto flex-1">
          {loading ? (
            <p className="text-gray-400 text-center py-8">Loading...</p>
          ) : logs.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No audit records found.</p>
          ) : (
            <div className="flex flex-col gap-0">
              {logs.map((log, index) => (
                <div key={log.id}>
                  {/* Block card */}
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                            actionColors[log.action] || "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {log.action}
                        </span>
                        <p className="text-sm font-medium mt-1 text-gray-800">
                          {log.performedBy}
                        </p>
                        <p className="text-xs text-gray-400">
                          {new Date(log.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <span className="text-xs text-gray-400">#{index + 1}</span>
                    </div>

                    {/* Hash section */}
                    <div className="bg-white border rounded-md p-3 mt-2 space-y-2">
                      <div>
                        <p className="text-xs text-gray-400 mb-0.5">Current hash</p>
                        <p className="font-mono text-xs text-gray-600 break-all">
                          {log.currentHash}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-0.5">Previous hash</p>
                        <p className="font-mono text-xs text-gray-400 break-all">
                          {log.previousHash === "0000000000000000000000000000000000000000000000000000000000000000"
                            ? "0000000000000000… (genesis block)"
                            : log.previousHash}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Chain connector */}
                  {index < logs.length - 1 && (
                    <div className="flex justify-center py-1">
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="w-0.5 h-3 bg-gray-300" />
                        <span className="text-gray-400 text-sm">↓</span>
                        <div className="w-0.5 h-3 bg-gray-300" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuditTrailModal;