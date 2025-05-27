import React, { useEffect, useState, useCallback } from "react";
import PostList from "./PostList";
import PostItem from "./PostItem";
import PostCreateForm from "./PostCreateForm";

// Constants
const API_BASE_URL = "https://jsonplaceholder.typicode.com";

function PostFeed({ currentUserId }) {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async (userIds) => {
    try {
      const userPromises = userIds.map((id) =>
        fetch(`${API_BASE_URL}/users/${id}`).then((res) => res.json())
      );
      const usersArr = await Promise.all(userPromises);
      return usersArr.reduce((acc, user) => {
        acc[user.id] = user;
        return acc;
      }, {});
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  }, []);

  const fetchPosts = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/posts`);
      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }
      const postsData = await response.json();
      return postsData;
    } catch (error) {
      console.error("Error fetching posts:", error);
      throw error;
    }
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const postsData = await fetchPosts();
        const sortedPosts = postsData.sort((a, b) => b.id - a.id);

        // Filter posts to avoid same user unless it's the current user
        const filteredPosts = sortedPosts.filter(
          (post, index, self) =>
            index ===
            self.findIndex(
              (p) =>
                (p.userId === post.userId && p.userId !== currentUserId) ||
                p.userId === currentUserId
            )
        );

        const uniqueUserIds = [...new Set(filteredPosts.map((p) => p.userId))];
        const usersMap = await fetchUsers(uniqueUserIds);

        setPosts(filteredPosts);
        setUsers(usersMap);
      } catch (error) {
        setError("Failed to load posts. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [currentUserId, fetchPosts, fetchUsers]);

  const handleAddPost = useCallback(
    (newPost) => {
      const postWithMetadata = {
        ...newPost,
        id: Date.now(),
        userId: currentUserId,
        likeCount: 0,
        likedByCurrentUser: false,
      };
      setPosts((currentPosts) => [postWithMetadata, ...currentPosts]);
    },
    [currentUserId]
  );

  if (isLoading) {
    return <div className="text-center p-4 text-white">Loading posts...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center p-4">{error}</div>;
  }

  return (
    <div className="space-y-4">
      <PostCreateForm onSubmit={handleAddPost} />
      {posts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          author={users[post.userId]}
          currentUserId={currentUserId}
        />
      ))}
    </div>
  );
}

export default PostFeed;
