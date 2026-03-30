import React, { useState, useContext } from "react";
import { FaRegThumbsUp, FaThumbsUp } from "react-icons/fa";
import { FaRegCommentDots } from "react-icons/fa";
import axios from 'axios';
import { authDataContext } from '../Context/AuthContext';
import { userDataContext } from '../Context/UserContext';

function Post({ post, onUpdate }) {
  const { serverUrl } = useContext(authDataContext);
  const { userData } = useContext(userDataContext);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [isLiked, setIsLiked] = useState(post.like.some(like => like._id === userData?._id));

  const handleLike = async () => {
    try {
      await axios.put(`${serverUrl}/api/post/like/${post._id}`, {}, { withCredentials: true });
      setIsLiked(!isLiked);
      onUpdate(); // Refresh posts
    } catch (error) {
      console.log(error);
    }
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;
    try {
      await axios.post(`${serverUrl}/api/post/comment/${post._id}`, { content: commentText }, { withCredentials: true });
      setCommentText("");
      onUpdate(); // Refresh posts
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md mb-4">

      {/* Author Section */}
      <div className="flex items-center gap-3">
        <img
          src={post?.author?.profileImage}
          alt="profile"
          className="w-12 h-12 rounded-full object-cover cursor-pointer"
        />
        <div>
          <h3 className="font-semibold cursor-default">
            {post?.author?.firstName} {post?.author?.lastName}
          </h3>
          <p className="text-sm text-gray-500 cursor-default">
            {post?.author?.headline}
          </p>
        </div>
      </div>

      
      <p className="mt-3 text-gray-800">{post?.description}</p>

      {/* Post Image */}
      {post?.image && (
        <img
          src={post?.image}
          alt="post"
          className="w-[85%] max-h-[400px] object-cover mx-auto mt-3 rounded-lg "
        />
      )}

      {/* Likes and Comments Count */}
      <div className="flex justify-between text-sm text-gray-500 mt-2">
        <span>{post.like.length} likes</span>
        <span>{post.comment.length} comments</span>
      </div>

      {/* Actions */}
      <div className="flex justify-around text-gray-600 pt-3 mt-3 border-t">
        <button onClick={handleLike} className={`cursor-pointer flex items-center gap-2 hover:text-blue-600 ${isLiked ? 'text-blue-600' : ''}`}>
          {isLiked ? <FaThumbsUp /> : <FaRegThumbsUp />}
          Like
        </button>

        <button onClick={() => setShowComments(!showComments)} className="cursor-pointer flex items-center gap-2 hover:text-blue-600">
          <FaRegCommentDots />
          Comment
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 border-t pt-4">
          {/* Add Comment */}
          <div className="flex gap-2 mb-4">
            <img
              src={userData?.profileImage}
              alt="profile"
              className="w-8 h-8 rounded-full object-cover"
            />
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleComment()}
              placeholder="Write a comment..."
              className="flex-1 border rounded-full px-3 py-1 text-sm"
            />
            <button onClick={handleComment} className="text-blue-600 text-sm">Post</button>
          </div>

          {/* Display Comments */}
          {post.comment.map((comment, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <img
                src={comment.user?.profileImage}
                alt="profile"
                className="w-6 h-6 rounded-full object-cover"
              />
              <div className="bg-gray-100 rounded-lg px-3 py-1 flex-1">
                <p className="text-sm font-semibold">{comment.user?.firstName} {comment.user?.lastName}</p>
                <p className="text-sm">{comment.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Post;
