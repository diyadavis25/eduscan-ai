
import React, { useState } from "react";
import api from "../api";
import { motion } from "framer-motion";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [rubric, setRubric] = useState("");
  const [result, setResult] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Choose file");
    const fd = new FormData();
    fd.append("file", file);
    if (rubric) fd.append("rubric", rubric);
    const res = await api.postForm("/upload-script", fd);
    setResult(res);
  };

  return (
    <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Upload Answer Script</h2>
      <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded-xl shadow-md">
        <input type="file" onChange={e=>setFile(e.target.files[0])} className="block w-full" accept="image/*,.pdf" />
        <textarea placeholder="Rubric / expected answer" value={rubric} onChange={e=>setRubric(e.target.value)} className="w-full border rounded px-3 py-2" />
        <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Upload & Grade</button>
      </form>

      {result && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 bg-gray-100 p-4 rounded shadow">
          <h3 className="font-bold text-lg">Result</h3>
          <p><b>File:</b> {result.filename}</p>
          <p><b>Score:</b> {result.score} / 10</p>
          <p><b>Confidence:</b> {result.confidence}</p>
          <p className="text-sm"><b>Preview:</b> {result.text?.substring(0,200)}...</p>
          <p><b>Bias flag:</b> {result.bias_flag ? "⚠️ Yes" : "✅ No"}</p>
        </motion.div>
      )}
    </motion.div>
  );
}