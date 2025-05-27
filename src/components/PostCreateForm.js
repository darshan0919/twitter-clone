import React, { useState, useCallback } from "react";
import { MAX_TITLE_LENGTH, MAX_BODY_LENGTH } from "../constants/post";
import { validatePostForm } from "../utils/validation";

function PostCreateForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  const validateForm = useCallback(() => {
    const errors = validatePostForm(title, body);
    if (errors.length > 0) {
      setError(errors[0]);
      return false;
    }
    return true;
  }, [title, body]);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      setError("");

      if (!validateForm()) {
        return;
      }

      onSubmit({ title: title.trim(), body: body.trim() });
      setTitle("");
      setBody("");
    },
    [title, body, onSubmit, validateForm]
  );

  const handleTitleChange = useCallback((e) => {
    const value = e.target.value;
    if (value.length <= MAX_TITLE_LENGTH) {
      setTitle(value);
    }
  }, []);

  const handleBodyChange = useCallback((e) => {
    const value = e.target.value;
    if (value.length <= MAX_BODY_LENGTH) {
      setBody(value);
    }
  }, []);

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 bg-gray-800 rounded-lg shadow"
    >
      <div className="p-4 border-b border-gray-700">
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Title"
          className="w-full p-2 text-lg font-medium border-none focus:outline-none focus:ring-0 bg-gray-800 text-white placeholder-gray-500"
          aria-label="Post title"
        />
      </div>
      <div className="p-4">
        <textarea
          value={body}
          onChange={handleBodyChange}
          placeholder="What's happening?"
          className="w-full p-2 border-none focus:outline-none focus:ring-0 resize-none bg-gray-800 text-white placeholder-gray-500"
          rows="4"
          aria-label="Post content"
        />
        <div className="flex justify-end mt-2">
          <span className="text-sm text-gray-400">
            {body.length}/{MAX_BODY_LENGTH}
          </span>
        </div>
      </div>
      {error && (
        <div className="px-4 text-red-500 text-sm" role="alert">
          {error}
        </div>
      )}
      <div className="p-4 border-t border-gray-700 flex justify-end">
        <button
          type="submit"
          className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
          disabled={!title.trim() || !body.trim()}
        >
          Post
        </button>
      </div>
    </form>
  );
}

export default PostCreateForm;
