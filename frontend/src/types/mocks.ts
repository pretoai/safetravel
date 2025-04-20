import { z } from "zod";

// Mocked forum schemas for ForumPost component
export interface ForumPost {
  id: number;
  categoryId: number;
  userId: number;
  title: string;
  content: string;
  isPinned: boolean;
  isLocked: boolean;
  viewCount: number;
  createdAt: string;
  updatedAt?: string;
}

export interface ForumComment {
  id: number;
  postId: number;
  userId: number;
  content: string;
  parentId?: number;
  createdAt: string;
  updatedAt?: string;
}

export interface ForumReactionType {
  id: number;
  userId: number;
  targetType: string;
  targetId: number;
  reactionType: string;
  createdAt: string;
}

// Forum post schema
export const insertForumPostSchema = z.object({
  categoryId: z.number(),
  userId: z.number(),
  title: z.string().min(5, "Title must be at least 5 characters"),
  content: z.string().min(10, "Content must be at least 10 characters"),
});

// Forum comment schema
export const insertForumCommentSchema = z.object({
  postId: z.number(),
  userId: z.number(),
  content: z.string().min(1, "Comment cannot be empty"),
  parentId: z.number().optional(),
});

// Forum reaction schema
export const insertForumReactionSchema = z.object({
  userId: z.number(),
  targetType: z.enum(["post", "comment"]),
  targetId: z.number(),
  reactionType: z.enum(["like", "helpful", "insightful"]),
}); 