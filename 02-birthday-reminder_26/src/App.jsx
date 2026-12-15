import { useState, useEffect, useRef } from "react";
import { getBirthdayStatus } from "./birthdayUtils";
import List from "./components/List";
import "./App.css";

const BIRTHDAYS_KEY = "birthdays";
const ALERTED_KEY = "alertedIds";

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [birthdays, setBirthdays] = useState(() => loadJSON(BIRTHDAYS_KEY, []));
  const [now, setNow] = useState(() => Date.now());
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Ids already alerted during their current 24h window. A ref (not state) so
  // updates are synchronous and never cause a re-render.
  const alertedRef = useRef(null);
  if (alertedRef.current === null) {
    alertedRef.current = new Set(loadJSON(ALERTED_KEY, []));
  }

  // One interval for the whole app
  useEffect(() => {
    console.log("start");
    const id = setInterval(() => {
      console.log("tick");
      setNow(Date.now());
    }, 1000);
    return () => {
      console.log("stop");
      clearInterval(id);
    };
  }, []);

  // Save the list whenever it changes
  useEffect(() => {
    localStorage.setItem(BIRTHDAYS_KEY, JSON.stringify(birthdays));
  }, [birthdays]);

  // Alert check: runs when the clock ticks or the list changes
  useEffect(() => {
    const alerted = alertedRef.current;
    const todayIds = new Set();
    const due = [];

    for (const b of birthdays) {
      if (getBirthdayStatus(b, now).isToday) {
        todayIds.add(b.id);
        if (!alerted.has(b.id)) due.push(b);
      }
    }

    let changed = false;
    // Forget ids whose window ended or that were deleted, so next year can alert again
    for (const id of alerted) {
      if (!todayIds.has(id)) {
        alerted.delete(id);
        changed = true;
      }
    }
    // Mark as alerted BEFORE showing the popup
    for (const b of due) {
      alerted.add(b.id);
      changed = true;
    }
    if (changed) {
      localStorage.setItem(ALERTED_KEY, JSON.stringify([...alerted]));
    }

    if (due.length > 0) {
      window.alert(due.map((b) => `It's ${b.name}'s birthday!`).join("\n"));
    }
  }, [now, birthdays]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !date || !time) return;
    setBirthdays((prev) => [...prev, { id: Date.now(), name: name.trim(), date, time }]);
    setName("");
    setDate("");
    setTime("");
  }

  function handleDelete(id) {
    setBirthdays((prev) => prev.filter((b) => b.id !== id));
  }

  // Computed during render, not stored in state
  const rows = birthdays
    .map((b) => ({ ...b, status: getBirthdayStatus(b, now) }))
    .sort((a, b) => a.status.msLeft - b.status.msLeft);

  return (
    <main>
      <h1>Birthday Countdown</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      <List rows={rows} onDelete={handleDelete} />
    </main>
  );
}