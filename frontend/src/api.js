const BASE = "/api/todos";

const check = async (res) => {
  if (!res.ok) {
    let message = "Request failed";
    try {
      const data = await res.json();
      message = data.message || message;
    } catch {
      // Ignore JSON parsing errors and keep fallback message.
    }
    throw new Error(message);
  }
  return res.status === 204 ? null : res.json();
};

export const todoApi = {
  async list(search = "") {
    const query = search.trim()
      ? `?search=${encodeURIComponent(search.trim())}`
      : "";
    const res = await fetch(`${BASE}${query}`);
    return check(res);
  },
  async create(title) {
    const res = await fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });
    return check(res);
  },
  async update(id, payload) {
    const res = await fetch(`${BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return check(res);
  },
  async remove(id) {
    const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
    return check(res);
  }
};
