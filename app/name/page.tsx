"use client";

import { useState, useEffect } from "react";

export default function NamesPage() {
  const [name, setName] = useState("");
  const [names, setNames] = useState([]);

  async function fetchNames() {
    const res = await fetch("/api/names");
    const data = await res.json();
    setNames(data);
  }

  useEffect(() => {
    fetchNames();
  }, []);

  async function handleSubmit() {
    await fetch("/api/names", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    setName("");
    fetchNames();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>اسم‌ها</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="اسم بنویس"
      />
      <button onClick={handleSubmit}>ثبت</button>

      <ul>
        {names.map((n: any) => (
          <li key={n.id}>{n.name}</li>
        ))}
      </ul>
    </div>
  );
}
