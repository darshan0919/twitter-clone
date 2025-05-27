import React from "react";
import PostFeed from "./components/PostFeed";
import "./App.css";

// Constants
const DEFAULT_USER_ID = "1"; // Using a valid user ID from JSONPlaceholder

function App() {
  return (
    <div className="max-w-2xl mx-auto p-4">
      <PostFeed currentUserId={DEFAULT_USER_ID} />
    </div>
  );
}

export default App;
