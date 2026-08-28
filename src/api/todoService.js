/**
 * todoService.js
 * ---------------------------------------------------------------------
 * Single source of truth for talking to the JSONPlaceholder Todos API.
 * Nothing outside this file should call `fetch` directly — components
 * and the App only ever import and call these functions.
 *
 * Note: JSONPlaceholder is a mock API. It validates and echoes requests
 * and returns realistic responses, but it does NOT actually persist
 * writes server-side (a POST always echoes back id: 201, a DELETE
 * always "succeeds" without removing anything). The calling code is
 * responsible for reconciling its local state after a successful call.
 * ---------------------------------------------------------------------
 */

const BASE_URL = "https://jsonplaceholder.typicode.com/todos";

async function handleResponse(res) {
  if (!res.ok) {
    const error = new Error(`Request failed with status ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

export const todoService = {
  /** GET /todos — fetch the full todo list */
  async getTodos() {
    const res = await fetch(BASE_URL);
    return handleResponse(res);
  },

  /** GET /todos/:id — fetch a single todo */
  async getTodoById(id) {
    const res = await fetch(`${BASE_URL}/${id}`);
    return handleResponse(res);
  },

  /** POST /todos — create a new todo */
  async createTodo(payload) {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  /** PATCH /todos/:id — partially update a todo (title, completed, etc.) */
  async updateTodo(id, changes) {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changes),
    });
    return handleResponse(res);
  },

  /** PUT /todos/:id — full replace of a todo (kept for completeness) */
  async replaceTodo(id, todo) {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo),
    });
    return handleResponse(res);
  },

  /** DELETE /todos/:id — delete a todo */
  async deleteTodo(id) {
    const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    return handleResponse(res);
  },
};
