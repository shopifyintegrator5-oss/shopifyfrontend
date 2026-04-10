import React, { useEffect, useState, useRef, useCallback } from "react";
import api from "../api";

function SyncLogPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState(null);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const observer = useRef();

  /* ================= FETCH LOGS ================= */
  const fetchLogs = async (reset = false) => {
    try {
      setLoading(true);
      setError(null);

      const currentPage = reset ? 0 : page;

      let url = `/api/sync-logs?page=${currentPage}&size=${size}`;

      if (fromDate && toDate) {
        url += `&fromDate=${fromDate}&toDate=${toDate}`;
      }

      const res = await api.get(url);
      const data = res.data;

      const newLogs = data?.content || data || [];

      setLogs(prev =>
        reset ? newLogs : [...prev, ...newLogs]
      );

      setTotalPages(data?.totalPages || 1);

    } catch (err) {
      console.error(err);
      setError("Failed to load sync logs.");
    } finally {
      setLoading(false);
      setInitialLoading(false);
    }
  };

  /* ================= INITIAL LOAD ================= */
  useEffect(() => {
    fetchLogs(true);
  }, []);

  /* ================= INFINITE SCROLL ================= */
  const lastLogRef = useCallback(node => {
    if (loading) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      if (
        entries[0].isIntersecting &&
        page + 1 < totalPages
      ) {
        setPage(prev => prev + 1);
      }
    });

    if (node) observer.current.observe(node);
  }, [loading, totalPages, page]);

  /* ================= LOAD NEXT PAGE ================= */
  useEffect(() => {
    if (page === 0) return;
    fetchLogs();
  }, [page]);

  /* ================= FILTER ================= */
  const handleSearch = () => {
    setPage(0);
    fetchLogs(true);
  };

  const handleClear = () => {
    setFromDate("");
    setToDate("");
    setPage(0);
    fetchLogs(true);
  };

  /* ================= STATUS BADGE ================= */
  const getStatusClass = status => {
    switch (status) {
      case "SUCCESS":
        return "bg-success";
      case "FAILED":
        return "bg-danger";
      default:
        return "bg-warning text-dark";
    }
  };

  return (
    <div className="bg-light min-vh-100">

      {/* ===== Enterprise Header ===== */}
      <div className="bg-white shadow-sm py-4 mb-4 border-bottom">
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <h4 className="fw-bold mb-1">Sync Activity Logs</h4>
            <small className="text-muted">
              Real-time monitoring of system integrations
            </small>
          </div>
          <div className="badge bg-dark fs-6 px-3 py-2">
            Total Records: {logs.length}
          </div>
        </div>
      </div>

      <div className="container">

        {/* ===== Filter Card ===== */}
        <div className="card shadow-sm border-0 rounded-4 mb-4">
          <div className="card-body">
            <div className="row align-items-end g-3">

              <div className="col-md-3">
                <label className="form-label fw-semibold">From Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={fromDate}
                  onChange={e => setFromDate(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">To Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={toDate}
                  onChange={e => setToDate(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <button
                  className="btn btn-primary me-2 px-4"
                  onClick={handleSearch}
                >
                  Apply Filter
                </button>
                <button
                  className="btn btn-outline-secondary px-4"
                  onClick={handleClear}
                >
                  Reset
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* ===== Table Card ===== */}
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body p-0">

            {initialLoading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" />
              </div>
            ) : logs.length === 0 ? (
              <div className="text-center text-muted py-5">
                No sync activity found.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Sync Type</th>
                      <th>Status</th>
                      <th>Start Time</th>
                      <th>End Time</th>
                      <th>Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((log, index) => {
                      const isLast = index === logs.length - 1;

                      return (
                        <tr
                          key={log.id}
                          ref={isLast ? lastLogRef : null}
                        >
                          <td className="fw-semibold">
                            {log.syncType}
                          </td>
                          <td>
                            <span
                              className={`badge ${getStatusClass(log.status)}`}
                            >
                              {log.status}
                            </span>
                          </td>
                          <td>
                            {log.startTime
                              ? new Date(log.startTime).toLocaleString()
                              : "—"}
                          </td>
                          <td>
                            {log.endTime
                              ? new Date(log.endTime).toLocaleString()
                              : "—"}
                          </td>
                          <td className="text-muted small">
                            {log.message || "—"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Bottom Loader */}
            {loading && !initialLoading && (
              <div className="text-center py-3">
                <div className="spinner-border spinner-border-sm text-primary" />
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default SyncLogPage;
