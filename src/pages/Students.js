import React, { useState, useEffect } from "react";
import api from "../api";
import { motion } from "framer-motion";

const API = "/students";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);

  async function load() {
    try {
      const res = await api.get(API);
      setStudents(res.data);
    } catch (err) {
      console.error("Failed to load students:", err);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`${API}/${editId}`, { name, course });
        setEditId(null);
      } else {
        await api.post(API, { name, course });
      }
      setName("");
      setCourse("");
      load();
    } catch (err) {
      console.error("Failed to save student:", err);
    }
  };

  const del = async (id) => {
    if (!window.confirm("Delete?")) return;
    try {
      await api.delete(`${API}/${id}`);
      load();
    } catch (err) {
      console.error("Failed to delete student:", err);
    }
  };

  const edit = (s) => {
    setEditId(s.id);
    setName(s.name);
    setCourse(s.course);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto"
    >
      <h2 className="text-2xl font-bold mb-4">Manage Students</h2>
      
      {/* Add/Edit Form */}
      <form onSubmit={submit} className="flex gap-3 mb-6">
        <input
          className="border rounded px-3 py-2 flex-1"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          className="border rounded px-3 py-2 flex-1"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded shadow hover:bg-indigo-700 transition">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* Student List */}
      <ul className="space-y-3">
        {students.map((s) => (
          <motion.li
            key={s.id}
            whileHover={{ scale: 1.02 }}
            className="bg-white shadow-md rounded-lg px-4 py-3 flex justify-between items-center"
          >
            <span>
              {s.name} — {s.course}
            </span>
            <div className="space-x-2">
              <button
                className="px-3 py-1 bg-yellow-400 rounded"
                onClick={() => edit(s)}
              >
                Edit
              </button>
              <button
                className="px-3 py-1 bg-red-500 text-white rounded"
                onClick={() => del(s.id)}
              >
                Delete
              </button>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
