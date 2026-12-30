"use client";

import { useCallback, useEffect, useState } from "react";
import styles from "./admin.module.css";

export default function AdminDashboard() {
  const [auth, setAuth] = useState(null);
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState([]);
  const [next, setNext] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (before) => {
    const response = await fetch("/api/admin/inquiries" + (before ? `?before=${before}` : ""), { cache: "no-store" });
    if (response.status === 401) { setAuth(false); setRows([]); return; }
    if (!response.ok) throw new Error("Unable to load inquiries.");
    const data = await response.json();
    setRows(previous => before ? [...previous, ...data.inquiries] : data.inquiries);
    setNext(data.next);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/session", { cache: "no-store" })
      .then(r => r.json()).then(data => { if (active) setAuth(!!data.authenticated); })
      .catch(() => { if (active) { setAuth(false); setError("Unable to check session."); } });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (auth) load().catch(e => setError(e.message));
  }, [auth, load]);

  async function login(event) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password })
      });
      if (!response.ok) throw new Error((await response.json()).error || "Sign in failed.");
      setPassword(""); setAuth(true);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  async function logout() {
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/session", { method: "DELETE" });
      if (!response.ok) throw new Error("Sign out failed.");
      setAuth(false); setRows([]); setNext(null);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  async function changeStatus(id, status) {
    setError("");
    try {
      const response = await fetch("/api/admin/inquiries", {
        method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status })
      });
      if (!response.ok) throw new Error("Unable to update status.");
      setRows(previous => previous.map(row => row.id === id ? { ...row, status } : row));
    } catch (e) { setError(e.message); }
  }

  async function more() {
    setBusy(true); setError("");
    try { await load(next); } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  return (
    <main className={styles.shell}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <img src="/brand/logo-symbol-white.svg" alt="The Craft Lance" width={72} height={48} style={{ height: 36, width: "auto", marginBottom: 12 }} />
            <p className={styles.eyebrow}>The Craft Lance · Private workspace</p>
            <h1>Admin dashboard</h1>
          </div>
          {auth && <button onClick={logout} disabled={busy}>Sign out</button>}
        </header>
        {error && <p className={styles.error} role="alert">{error}</p>}
        {auth === null && <p>Checking session…</p>}
        {auth === false && (
          <form className={styles.login} onSubmit={login}>
            <h2>Owner sign in</h2>
            <p>Enter your private administrator password.</p>
            <label htmlFor="admin-password">Password</label>
            <input id="admin-password" type="password" autoComplete="current-password" required maxLength={256}
              value={password} onChange={e => setPassword(e.target.value)} />
            <button disabled={busy} type="submit">{busy ? "Signing in…" : "Sign in"}</button>
          </form>
        )}
        {auth && (
          <section>
            <h2>Project inquiries</h2>
            {!rows.length && <p>No inquiries yet.</p>}
            <div className={styles.list}>
              {rows.map(row => (
                <article className={styles.card} key={row.id}>
                  <div className={styles.cardHead}>
                    <div><h3>{row.name}</h3><p>{row.email} · {row.mobile}</p></div>
                    <select aria-label={`Status for ${row.name}`} value={row.status} onChange={e => changeStatus(row.id, e.target.value)}>
                      <option value="new">New</option><option value="in_progress">In progress</option><option value="closed">Closed</option>
                    </select>
                  </div>
                  <p className={styles.meta}>#{row.id} · {row.project_type || "General inquiry"} · {new Date(row.created_at).toLocaleString()}</p>
                  <p className={styles.message}>{row.message}</p>
                </article>
              ))}
            </div>
            {next && <button onClick={more} disabled={busy}>Load more</button>}
          </section>
        )}
      </div>
    </main>
  );
}
