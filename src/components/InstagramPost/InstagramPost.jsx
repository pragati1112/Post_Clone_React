import React, { useState } from 'react';
import './InstagramPost.css';

// Reusable Instagram Post Component
const InstagramPost = (props) => {
  // Destructure props for easier access
  const { username, profileImage, postImage, caption, likes, initialCommentsCount, initialSharesCount } = props;

  // State for the like button (true/false)
  const [isLiked, setIsLiked] = useState(false);
  
  // State for the number of likes
  const [likeCount, setLikeCount] = useState(likes);

  // State for the comments list
  const [commentsList, setCommentsList] = useState([]);
  
  // State for the text in the comment input box
  const [inputText, setInputText] = useState('');

  // State to toggle the VISIBILITY of the entire comment area
  const [showCommentsSection, setShowCommentsSection] = useState(false);

  // New state for Repost and Send (starting from 0)
  const [repostCount, setRepostCount] = useState(0);
  const [sendCount, setSendCount] = useState(0);

  // Function to handle clicking the like button
  function handleLikeClick() {
    if (isLiked === false) {
      setLikeCount(likeCount + 1);
      setIsLiked(true);
    } else {
      setLikeCount(likeCount - 1);
      setIsLiked(false);
    }
  }

  // Function to handle typing in the input box
  function handleInputChange(event) {
    setInputText(event.target.value);
  }

  // Function to add a new comment
  function handleAddComment(event) {
    event.preventDefault();
    if (inputText !== '') {
      const newCommentObject = { user: 'my_username', text: inputText };
      setCommentsList([...commentsList, newCommentObject]);
      setInputText('');
    }
  }

  // Function to toggle the comment area
  function toggleCommentsSection() {
    setShowCommentsSection(!showCommentsSection);
  }

  return (
    <div className="insta-card">
      <div className="card-header">
        <img src={profileImage} alt="profile" className="user-icon" />
        <span className="user-name-top">{username}</span>
      </div>

      <div className="card-image">
        <img src={postImage} alt="post content" className="main-img" />
      </div>

      <div className="card-footer">
        {/* Modern Icon Row with Counters */}
        <div className="action-row">
          <div className="left-actions">
            {/* Like Icon */}
            <div className="action-item" onClick={handleLikeClick}>
              {isLiked ? (
                <svg className="icon liked" viewBox="0 0 48 48"><path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 14.9 17.8 24.7 21.2 26.7.8.5 1.8.7 2.8.7s2-.2 2.8-.7c3.4-2 21.2-11.8 21.2-26.7 0-8-6-14.5-13.4-14.5z"></path></svg>
              ) : (
                <svg className="icon" viewBox="0 0 24 24"><path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.193 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.03.044.07.086.117.126a4.21 4.21 0 0 1 3.792-1.941V3.9z" fill="none" stroke="currentColor" strokeWidth="2"></path></svg>
              )}
              <span className="count-text">{likeCount}</span>
            </div>
            
            {/* Comment Icon (Toggle) */}
            <div className="action-item" onClick={toggleCommentsSection}>
              <svg className="icon" viewBox="0 0 24 24"><path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2"></path></svg>
              <span className="count-text">{initialCommentsCount + commentsList.length}</span>
            </div>

            {/* Repost Icon */}
            <div className="action-item" onClick={() => setRepostCount(repostCount + 1)}>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>
              <span className="count-text">{repostCount}</span>
            </div>

            {/* Send Icon */}
            <div className="action-item" onClick={() => setSendCount(sendCount + 1)}>
              <svg className="icon" viewBox="0 0 24 24"><line fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" x1="22" x2="9.218" y1="3" y2="10.083"></line><polygon fill="none" points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334" stroke="currentColor" strokeLinejoin="round" strokeWidth="2"></polygon></svg>
              <span className="count-text">{sendCount}</span>
            </div>
          </div>
          
          <div className="right-actions">
            <svg className="icon" viewBox="0 0 24 24"><polygon fill="none" points="20 21 12 13.44 4 21 4 3 20 3 20 21" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></polygon></svg>
          </div>
        </div>

        {/* Caption/Title Area */}
        <div className="caption-section">
          <span className="bold-user">{username}</span> {caption}
        </div>

        {/* Dynamic Comment Section (Toggled) */}
        {showCommentsSection && (
          <div className="comment-area">
            {/* List of Comments */}
            <div className="comments-list">
              {commentsList.map((c, i) => (
                <div key={i} className="caption-section">
                  <span className="bold-user">{c.user}</span> {c.text}
                </div>
              ))}
            </div>

            {/* Comment Input Box */}
            <form className="comment-box" onSubmit={handleAddComment}>
              <input 
                type="text" 
                placeholder="Add a comment..." 
                className="input-field"
                value={inputText}
                onChange={handleInputChange}
              />
              <button type="submit" className="post-btn" disabled={inputText === ''}>Post</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default InstagramPost;
