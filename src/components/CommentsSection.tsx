import { useState } from "react";
import { type Comment } from "../types/investment";

interface CommentsSectionProps {
  comments: Comment[];
  isDark: boolean;
}

export default function CommentsSection({
  comments,
  isDark,
}: CommentsSectionProps) {
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  const sortedComments = [...comments].sort((a, b) => {
    const dateA = new Date(a.timestamp).getTime();
    const dateB = new Date(b.timestamp).getTime();
    return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
  });

  if (comments.length === 0) {
    return (
      <div
        className="text-center py-12"
        style={{
          color: isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)",
        }}
      >
        <p className="text-sm font-light">No comments yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Sort Controls */}
      <div className="flex justify-end">
        <button
          onClick={() =>
            setSortOrder(sortOrder === "newest" ? "oldest" : "newest")
          }
          className="text-xs font-light tracking-widest transition-all duration-300"
          style={{
            color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
            letterSpacing: "0.1em",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = isDark
              ? "rgba(255,255,255,0.8)"
              : "rgba(0,0,0,0.8)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = isDark
              ? "rgba(255,255,255,0.5)"
              : "rgba(0,0,0,0.5)";
          }}
        >
          {sortOrder === "newest" ? "OLDEST FIRST" : "NEWEST FIRST"}
        </button>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {sortedComments.map((comment, index) => {
          const date = new Date(comment.timestamp);
          const formattedDate = date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          });
          const formattedTime = date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          });

          return (
            <div
              key={comment.id}
              className="transition-all duration-500"
              style={{
                animation: `slideInUp 0.6s ease-out ${index * 0.1}s backwards`,
              }}
            >
              {/* Comment Card */}
              <div
                className="p-6 border rounded transition-all duration-300 hover:shadow-sm"
                style={{
                  borderColor: isDark
                    ? "rgba(255,255,255,0.12)"
                    : "rgba(0,0,0,0.08)",
                  backgroundColor: isDark
                    ? "rgba(255,255,255,0.02)"
                    : "rgba(0,0,0,0.01)",
                }}
              >
                {/* Date and Time */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p
                      className="text-xs font-light tracking-widest"
                      style={{
                        color: isDark
                          ? "rgba(255,255,255,0.5)"
                          : "rgba(0,0,0,0.5)",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {formattedDate}
                    </p>
                    <p
                      className="text-xs font-light"
                      style={{
                        color: isDark
                          ? "rgba(255,255,255,0.4)"
                          : "rgba(0,0,0,0.4)",
                      }}
                    >
                      {formattedTime}
                    </p>
                  </div>
                </div>

                {/* Comment Text */}
                <p
                  className="text-sm font-light leading-relaxed"
                  style={{
                    color: isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.7)",
                  }}
                >
                  {comment.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
