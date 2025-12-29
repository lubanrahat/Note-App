"use client";

import { useState } from "react";

export default function NotesClient() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loding, setLoding] = useState(false);

  const createNote = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      return;
    }
    setLoding(true);
    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });
      const result = await response.json();
      console.log(result);
      setLoding(false);
    } catch (error) {
      console.error("Error createing notes", error);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={createNote} className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-4">Create New Note</h2>
        <div className=" space-y-4">
          <input
            className="w-full p-3 border border-gray-300 rounded-md focus: outline-none focus:ring-2 focus: ring-blue-500 text-gray-800"
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            required
          />
          <textarea
            placeholder="Note Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-md focus: outline-none focus:ring-2 focus: ring-blue-500 text-gray-800"
          />
          <button
            type="Submit"
            disabled={loding}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-500 cursor-pointer"
          >
            {loding ? "Creating..." : "Create Note"}
          </button>
        </div>
      </form>
    </div>
  );
}
