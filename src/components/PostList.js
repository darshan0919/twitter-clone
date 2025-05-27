import React from "react";
import PostItem from "./PostItem";

function PostList({ posts, users, currentUserId }) {
  if (!posts.length) {
    return (
      <div className="text-center text-gray-500 p-4">
        No posts available. Be the first to post!
      </div>
    );
  }

  return (
    <section aria-label="Posts feed">
      {posts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          author={users[post.userId]}
          currentUserId={currentUserId}
        />
      ))}
    </section>
  );
}

export default React.memo(PostList);
