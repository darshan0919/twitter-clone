import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";
import { rest } from "msw";
import { setupServer } from "msw/node";

// Mock API responses
const mockPosts = [
  {
    id: 1,
    title: "First Post",
    body: "This is the first post",
    userId: 1,
  },
  {
    id: 2,
    title: "Second Post",
    body: "This is the second post",
    userId: 2,
  },
];

const mockUsers = {
  1: { id: 1, name: "John Doe" },
  2: { id: 2, name: "Jane Smith" },
};

// Setup MSW server
const server = setupServer(
  // Mock posts endpoint
  rest.get("https://jsonplaceholder.typicode.com/posts", (req, res, ctx) => {
    return res(ctx.json(mockPosts));
  }),
  // Mock users endpoint
  rest.get(
    "https://jsonplaceholder.typicode.com/users/:id",
    (req, res, ctx) => {
      const { id } = req.params;
      return res(ctx.json(mockUsers[id]));
    }
  )
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe("App Integration Tests", () => {
  it("renders the app with loading state", () => {
    render(<App />);
    expect(screen.getByText(/loading posts/i)).toBeInTheDocument();
  });

  it("loads and displays posts with author names", async () => {
    render(<App />);

    // Wait for first post to load
    await waitFor(() => {
      expect(screen.getByText("First Post")).toBeInTheDocument();
    });

    // Check second post
    expect(screen.getByText("Second Post")).toBeInTheDocument();

    // Check author names
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Jane Smith")).toBeInTheDocument();
  });

  it("handles API error gracefully", async () => {
    // Override the posts endpoint to return an error
    server.use(
      rest.get(
        "https://jsonplaceholder.typicode.com/posts",
        (req, res, ctx) => {
          return res(ctx.status(500));
        }
      )
    );

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/failed to load posts/i)).toBeInTheDocument();
    });
  });

  it("allows creating a new post", async () => {
    render(<App />);

    // Wait for initial posts to load
    await waitFor(() => {
      expect(screen.getByText("First Post")).toBeInTheDocument();
    });

    // Fill in the post form
    const titleInput = screen.getByPlaceholderText("Title");
    const bodyInput = screen.getByPlaceholderText("What's happening?");
    const submitButton = screen.getByRole("button", { name: /post/i });

    await userEvent.type(titleInput, "New Test Post");
    await userEvent.type(bodyInput, "This is a new test post");
    await userEvent.click(submitButton);

    // Check if the new post appears
    await waitFor(() => {
      expect(screen.getByText("New Test Post")).toBeInTheDocument();
    });
    expect(screen.getByText("This is a new test post")).toBeInTheDocument();
  });

  it("validates post form input", async () => {
    render(<App />);

    // Wait for initial posts to load
    await waitFor(() => {
      expect(screen.getByText("First Post")).toBeInTheDocument();
    });

    const submitButton = screen.getByRole("button", { name: /post/i });

    // Try to submit empty form
    await userEvent.click(submitButton);
    expect(screen.getByText("Title is required")).toBeInTheDocument();

    // Try to submit with too long title
    const titleInput = screen.getByPlaceholderText("Title");
    await userEvent.type(titleInput, "a".repeat(101));
    await userEvent.click(submitButton);
    expect(
      screen.getByText("Title must be less than 100 characters")
    ).toBeInTheDocument();

    // Try to submit with too long body
    const bodyInput = screen.getByPlaceholderText("What's happening?");
    await userEvent.type(bodyInput, "a".repeat(51));
    await userEvent.click(submitButton);
    expect(
      screen.getByText("Post content must be less than 50 characters")
    ).toBeInTheDocument();
  });

  it("handles like functionality", async () => {
    render(<App />);

    // Wait for posts to load
    await waitFor(() => {
      expect(screen.getByText("First Post")).toBeInTheDocument();
    });

    // Find and click the like button
    const likeButton = screen.getByRole("button", { name: /like post/i });
    await userEvent.click(likeButton);

    // Check if like button is active
    expect(likeButton).toHaveClass("text-red-500");

    // Unlike the post
    await userEvent.click(likeButton);
    expect(likeButton).toHaveClass("text-gray-400");
  });

  it("handles retweet functionality", async () => {
    render(<App />);

    // Wait for posts to load
    await waitFor(() => {
      expect(screen.getByText("First Post")).toBeInTheDocument();
    });

    // Find and click the retweet button
    const retweetButton = screen.getByRole("button", { name: /retweet/i });
    await userEvent.click(retweetButton);

    // Check if retweet button is active
    expect(retweetButton).toHaveClass("text-blue-400");

    // Undo retweet
    await userEvent.click(retweetButton);
    expect(retweetButton).toHaveClass("text-gray-400");
  });

  it("shows 'You' for current user's posts", async () => {
    render(<App />);

    // Wait for posts to load
    await waitFor(() => {
      expect(screen.getByText("First Post")).toBeInTheDocument();
    });

    // Check if the current user's post shows "You"
    expect(screen.getByText("You")).toBeInTheDocument();
  });

  it("maintains dark theme styling", async () => {
    render(<App />);

    // Wait for posts to load
    await waitFor(() => {
      expect(screen.getByText("First Post")).toBeInTheDocument();
    });

    // Check dark theme classes
    const post = screen.getByRole("article");
    expect(post).toHaveClass("bg-gray-800");

    const title = screen.getByText("First Post");
    expect(title).toHaveClass("text-white");

    const authorName = screen.getByText("John Doe");
    expect(authorName).toHaveClass("font-bold", "text-white");
  });
});
