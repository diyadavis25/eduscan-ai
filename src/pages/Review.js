import React, { useEffect, useState } from "react";
import api from "../api";
import { motion } from "framer-motion";

export default function Review() {
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [override, setOverride] = useState("");

  async function load() {
    try {
      const res = await api.get("/results");
      setResults(res.data);
    } catch (err) {
      console.error("Failed to load results", err);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const pick = (r) => {
    setSelected(r);
    setOverride(r.override_score ?? "");
  };

  const saveOverride = async () => {
    if (!selected) return;
    try {
      await api.post(
        `/results/${selected.id}/override?new_score=${Number(override)}`
      );
      await load();
      setSelected(null);
      setOverride("");
    } catch (err) {
      console.error("Failed to save override", err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto"
    >
      <h2 className="text-2xl font-bold mb-4">Teacher Review & Override</h2>
      <div className="grid grid-cols-2 gap-6">
        {/* Results List */}
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="font-bold mb-2">Recent Results</h3>
          <ul className="space-y-2">
            {results.map((r) => (
              <li
                key={r.id}
                className="flex justify-between items-center p-2 bg-gray-50 rounded hover:bg-gray-100"
              >
                <span>
                  {r.filename} — Score: {r.override_score ?? r.score}
                </span>
                <button
                  className="px-3 py-1 bg-indigo-600 text-white rounded"
                  onClick={() => pick(r)}
                >
                  Review
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Review Panel */}
        <div className="bg-white rounded-xl shadow p-4">
          {selected ? (
            <div>
              <h3 className="font-bold mb-2">Selected Script</h3>
              <p className="text-sm mb-2">
                {selected.text?.substring(0, 400)}...
              </p>
              <input
                type="number"
                className="border px-2 py-1 rounded w-24"
                value={override}
                onChange={(e) => setOverride(e.target.value)}
              />
              <button
                className="ml-3 bg-green-600 text-white px-3 py-1 rounded"
                onClick={saveOverride}
              >
                Save Override
              </button>
            </div>
          ) : (
            <p>Select a script to review.</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
