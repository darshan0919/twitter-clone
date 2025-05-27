import { MAX_TITLE_LENGTH, MAX_BODY_LENGTH } from "../constants/post";

export const validatePostForm = (title, body) => {
  const errors = [];

  if (!title.trim()) {
    errors.push("Title is required");
  }
  if (!body.trim()) {
    errors.push("Post content is required");
  }
  if (title.length > MAX_TITLE_LENGTH) {
    errors.push(`Title must be less than ${MAX_TITLE_LENGTH} characters`);
  }
  if (body.length > MAX_BODY_LENGTH) {
    errors.push(`Post content must be less than ${MAX_BODY_LENGTH} characters`);
  }

  return errors;
};
