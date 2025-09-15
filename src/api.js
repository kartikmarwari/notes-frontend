// src/api.js
export const API_BASE = "http://127.0.0.1:5000";
export const API = API_BASE + "/api";

export async function apiPost(path, body, isForm = false) {
  const url = API + path;
  if (isForm) {
    const res = await fetch(url, { method: "POST", body });
    return res.json();
  } else {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    return res.json();
  }
}

export async function apiGet(path) {
  const res = await fetch(API + path);
  return res.json();
}

export async function apiDelete(path, body) {
  const res = await fetch(API + path, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body || {})
  });
  return res.json();
}
