import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function Leaderboard() {
  const [name, setName] = useState("");
  const [iq, setIq] = useState("");
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchLeaderboard() {
    setLoading(true);
    const { data, error } = await supabase
      .from("iq_points")
      .select("*")
      .order("iq", { ascending: false });
    if (error) console.error(error);
    else setLeaderboard(data);
    setLoading(false);
  }

  async function submitIQ(e) {
    e.preventDefault();
    if (!name || !iq) return alert("Please fill in all fields.");
    const { error } = await supabase.from("iq_points").insert([{ name, iq: Number(iq) }]);
    if (error) {
      console.error(error);
      alert("Error submitting score.");
    } else {
      setName("");
      setIq("");
      fetchLeaderboard();
    }
  }

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  return (
    <div className="w-full max-w-md bg-zinc-900 border border-yellow-500 rounded-2xl p-6 shadow-xl">
      <h1 className="text-2xl font-bold text-center mb-4">
        🧠 Intuition IQ Leaderboard
      </h1>

      <form onSubmit={submitIQ} className="flex flex-col gap-3 mb-6">
        <input
          className="bg-black border border-yellow-500 rounded-lg p-2 text-yellow-400 placeholder-yellow-600"
          placeholder="Your Name or Wallet Address"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="bg-black border border-yellow-500 rounded-lg p-2 text-yellow-400 placeholder-yellow-600"
          placeholder="Your IQ Points"
          type="number"
          value={iq}
          onChange={(e) => setIq(e.target.value)}
        />
        <button
          type="submit"
          className="bg-yellow-500 text-black font-bold py-2 rounded-lg hover:bg-yellow-400 transition"
        >
          Submit
        </button>
      </form>

      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-semibold">🏆 Leaderboard</h2>
        <button
          onClick={fetchLeaderboard}
          className="bg-yellow-500 text-black px-3 py-1 rounded-md hover:bg-yellow-400"
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <ul className="divide-y divide-yellow-500">
        {leaderboard.map((entry, index) => (
          <li key={index} className="flex justify-between py-2">
            <span>
              {index + 1}. {entry.name}
            </span>
            <span>{entry.iq}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}