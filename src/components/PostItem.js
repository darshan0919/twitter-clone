import React, { useState, useCallback } from "react";

const HeartIcon = ({ filled, isHovered }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={filled || isHovered ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
    />
  </svg>
);

const RetweetIcon = ({ filled, isHovered }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={filled || isHovered ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
    />
  </svg>
);

const PostItem = ({ post, author, currentUserId }) => {
  const [liked, setLiked] = useState(false);
  const [isLikedHovered, setIsLikedHovered] = useState(false);
  const [retweeted, setRetweeted] = useState(false);
  const [isRetweetHovered, setIsRetweetHovered] = useState(false);

  const handleLike = useCallback(() => {
    setLiked((prev) => !prev);
  }, []);

  const handleRetweet = useCallback(() => {
    setRetweeted((prev) => !prev);
  }, []);

  const authorName =
    post.userId === currentUserId
      ? "You"
      : author
      ? author.name
      : "Unknown Author";

  return (
    <article className="bg-gray-800 rounded-lg p-4 mb-4 shadow-lg">
      <div className="flex items-start space-x-4">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-white mb-2">{post.title}</h2>
          <p className="text-gray-300 mb-4">{post.body}</p>
          <div className="flex items-center justify-between">
            <span className="font-bold text-white">{authorName}</span>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleRetweet}
                onMouseEnter={() => setIsRetweetHovered(true)}
                onMouseLeave={() => setIsRetweetHovered(false)}
                className={`p-2 transition-colors duration-200 ${
                  retweeted ? "text-blue-400" : "text-gray-400"
                }`}
                aria-label={retweeted ? "Undo retweet" : "Retweet"}
              >
                <RetweetIcon filled={retweeted} isHovered={isRetweetHovered} />
              </button>
              <button
                onClick={handleLike}
                onMouseEnter={() => setIsLikedHovered(true)}
                onMouseLeave={() => setIsLikedHovered(false)}
                className={`p-2 transition-colors duration-200 ${
                  liked ? "text-red-500" : "text-gray-400"
                }`}
                aria-label={liked ? "Unlike post" : "Like post"}
              >
                <HeartIcon filled={liked} isHovered={isLikedHovered} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default PostItem;
