import express from "express";
import { toggleLike, addComment } from "../controllers/blogController.js";
import {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";
import { getMyBlogs } from "../controllers/blogController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .get(getBlogs)          // public
  .post(protect, createBlog); // protected

  
router.get("/my", protect, getMyBlogs);

router.route("/:id")
  .get(getBlogById)       // public
  .put(protect, updateBlog)
  .delete(protect, deleteBlog);

  
router.post("/:id/like", protect, toggleLike);
router.post("/:id/comment", protect, addComment);


export default router;
