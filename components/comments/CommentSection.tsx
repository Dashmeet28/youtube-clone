"use client";

import { useState, useEffect } from "react";

interface CommentType {
  id: number;
  text: string;
  likes: number;
  dislikes: number;
  city: string;
}

export default function CommentSection() {

  const [comment, setComment] = useState("");

  const [comments, setComments] = useState<CommentType[]>([]);

  const [city, setCity] = useState("");

  useEffect(() => {

    // Demo Location
    setCity("Chennai");

  }, []);

  const addComment = () => {

    if (!comment.trim()) return;

    // Block Special Characters
    const specialCharRegex =
      /[!@#$%^&*(),.?":{}|<>]/g;

    if (specialCharRegex.test(comment)) {

      alert(
        "Special characters are not allowed"
      );

      return;
    }

    const newComment = {
      id: Date.now(),
      text: comment,
      likes: 0,
      dislikes: 0,
      city,
    };

    setComments([newComment, ...comments]);

    setComment("");
  };

  const likeComment = (id: number) => {

    setComments(

      comments.map((c) =>

        c.id === id
          ? {
              ...c,
              likes: c.likes + 1,
            }
          : c
      )
    );
  };

  const dislikeComment = (id: number) => {

    const updatedComments = comments
      .map((c) =>

        c.id === id
          ? {
              ...c,
              dislikes: c.dislikes + 1,
            }
          : c
      )

      // Auto Remove After 2 Dislikes
      .filter((c) => c.dislikes < 2);

    setComments(updatedComments);
  };

  const translateComment = (
    text: string
  ) => {

    alert(
      "Translated Comment:\n\n" + text
    );
  };

  return (

    <div className="mt-10">

      <h2 className="text-4xl font-bold mb-6">

        Comments

      </h2>

      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Add Comment"
          value={comment}
          onChange={(e) =>
            setComment(e.target.value)
          }
          className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-5 py-4 text-lg"
        />

        <button
          onClick={addComment}
          className="bg-red-600 px-8 py-4 rounded-xl text-lg"
        >
          Post
        </button>

      </div>

      <div className="mt-8 space-y-5">

        {comments.map((c) => (

          <div
            key={c.id}
            className="bg-zinc-900 p-5 rounded-2xl"
          >

            <div className="flex items-center justify-between">

              <h3 className="text-xl font-semibold">
                User
              </h3>

              <p className="text-gray-400">
                📍 {c.city}
              </p>

            </div>

            <p className="text-lg mt-4">

              {c.text}

            </p>

            <div className="flex gap-4 mt-5">

              <button
                onClick={() =>
                  likeComment(c.id)
                }
                className="bg-zinc-800 px-4 py-2 rounded-lg"
              >
                👍 {c.likes}
              </button>

              <button
                onClick={() =>
                  dislikeComment(c.id)
                }
                className="bg-zinc-800 px-4 py-2 rounded-lg"
              >
                👎 {c.dislikes}
              </button>

              <button
                onClick={() =>
                  translateComment(c.text)
                }
                className="bg-blue-600 px-4 py-2 rounded-lg"
              >
                Translate
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}