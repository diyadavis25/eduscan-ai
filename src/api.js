// centralized API wrapper
const API_BASE = "http://localhost:8000/api";

async function request(path, opts = {}) {
  const res = await fetch(`${API_BASE}${path}`, opts);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "API error");
  }
  return res.json();
}

export default {
  get: (p) => request(p),

  post: (p, body) =>
    request(p, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),

  postForm: (p, formData) =>
    request(p, {
      method: "POST",
      body: formData,
    }),

  put: (p, body) =>
    request(p, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),

  del: (p) =>
    request(p, {
      method: "DELETE",
    }),
};
