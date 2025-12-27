import React, { useEffect, useState } from "react";
import api from "../api";

function SyncLogPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    const res = await api.get(`/api/sync-logs`);
    setLogs(res.data);
  };

  return (
    <div className="card">
      <h2>Sync Logs</h2>
      <table>
        <thead>
          <tr>
            <th>Sync Type</th>
            <th>Status</th>
            <th>Start</th>
            <th>End</th>
            <th>Message</th>
          </tr>
        </thead>
        <tbody>
          {logs.map(log => (
            <tr key={log.id}>
              <td>{log.syncType}</td>
              <td>
                <span className={`badge ${log.status.toLowerCase()}`}>
                  {log.status}
                </span>
              </td>
              <td>{log.startTime}</td>
              <td>{log.endTime}</td>
              <td>{log.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SyncLogPage;
