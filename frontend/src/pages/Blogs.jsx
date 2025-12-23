import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const { user, token } = useAuth();

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // comment text per blog
  const [commentTexts, setCommentTexts] = useState({});

  const fetchBlogs = async () => {
    const res = await fetch("http://localhost:5000/api/blogs");
    const data = await res.json();
    setBlogs(data);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    const res = await fetch(`http://localhost:5000/api/blogs/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) fetchBlogs();
    else alert("Not authorized");
  };

  return (
    <div className="page-container">
      <h2 className="text-center mb-4">All Blogs</h2>

      {blogs.length === 0 ? (
        <div className="empty-state">
          <h3>No blogs yet</h3>
          <p>Be the first to create a blog post!</p>
        </div>
      ) : (
        blogs.map((blog) => {
          const isOwner = user && blog.author?._id === user.id;

          return (
            <div key={blog._id} className="blog-post">
              <h3 className="blog-post-title">{blog.title}</h3>
              <div className="blog-post-meta">
                By {blog.author?.name || "Unknown"}
              </div>
              <div className="blog-post-content">{blog.content}</div>

              {/* LIKE BUTTON */}
              {user && (
                <div className="mb-3">
                  <button
                    onClick={async () => {
                      const res = await fetch(
                        `http://localhost:5000/api/blogs/${blog._id}/like`,
                        {
                          method: "POST",
                          headers: {
                            Authorization: `Bearer ${token}`,
                          },
                        }
                      );
                      if (res.ok) fetchBlogs();
                    }}
                    className="btn btn-secondary"
                  >
                    👍 {blog.likes.length}
                  </button>
                </div>
              )}

              {/* OWNER ACTIONS */}
              {isOwner && (
                <div className="d-flex gap-2 mb-3">
                  <button
                    onClick={() => {
                      setEditingId(blog._id);
                      setEditTitle(blog.title);
                      setEditContent(blog.content);
                    }}
                    className="btn btn-info"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              )}

              {/* EDIT FORM */}
              {editingId === blog._id && (
                <div className="card mb-3">
                  <div className="card-body">
                    <label htmlFor={`edit-title-${blog._id}`}>Title</label>
                    <input
                      id={`edit-title-${blog._id}`}
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="form-control mb-3"
                    />

                    <label htmlFor={`edit-content-${blog._id}`}>Content</label>
                    <textarea
                      id={`edit-content-${blog._id}`}
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="form-control mb-3"
                    />

                    <div className="d-flex gap-2">
                      <button
                        onClick={async () => {
                          const res = await fetch(
                            `http://localhost:5000/api/blogs/${blog._id}`,
                            {
                              method: "PUT",
                              headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${token}`,
                              },
                              body: JSON.stringify({
                                title: editTitle,
                                content: editContent,
                              }),
                            }
                          );

                          if (res.ok) {
                            setEditingId(null);
                            fetchBlogs();
                          } else {
                            alert("Update failed");
                          }
                        }}
                        className="btn btn-success"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => setEditingId(null)}
                        className="btn btn-secondary"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* COMMENTS */}
              <div className="comments-section">
                <h4 className="mb-3">Comments ({blog.comments.length})</h4>

                {blog.comments.length > 0 && (
                  <div className="mb-3">
                    {blog.comments.map((comment, index) => (
                      <div key={index} className="comment">
                        <div className="comment-author">
                          <strong>@{comment.user?.name || "Unknown User"}</strong>
                        </div>
                        <div className="comment-text">{comment.text}</div>
                      </div>
                    ))}
                  </div>
                )}

                {user && (
                  <div className="d-flex gap-2">
                    <input
                      type="text"
                      placeholder="Add a comment..."
                      value={commentTexts[blog._id] || ""}
                      onChange={(e) =>
                        setCommentTexts({
                          ...commentTexts,
                          [blog._id]: e.target.value,
                        })
                      }
                      className="form-control"
                      style={{ flex: 1 }}
                    />

                    <button
                      onClick={async () => {
                        const res = await fetch(
                          `http://localhost:5000/api/blogs/${blog._id}/comment`,
                          {
                            method: "POST",
                            headers: {
                              "Content-Type": "application/json",
                              Authorization: `Bearer ${token}`,
                            },
                            body: JSON.stringify({
                              text: commentTexts[blog._id],
                            }),
                          }
                        );

                        if (res.ok) {
                          setCommentTexts({
                            ...commentTexts,
                            [blog._id]: "",
                          });
                          fetchBlogs();
                        }
                      }}
                      className="btn btn-primary"
                    >
                      Comment
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Blogs;
