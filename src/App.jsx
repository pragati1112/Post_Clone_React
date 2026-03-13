import React from 'react';
import InstagramPost from './components/InstagramPost/InstagramPost';
import dogImage from './assets/images/dog.webp';

function App() {
  const samplePosts = [
    {
      username: 'pragti_Ahir',
      profileImage: dogImage,
      postImage: dogImage,
      caption: 'My cute dog! #mydog #doglover #cut',
      likes: 1,
      initialCommentsCount: 0,
      initialSharesCount: 0
    }
  ];

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>InstaClone</h1>
      </header>
      <main className="posts-feed">
        {samplePosts.map((post, index) => (
          <InstagramPost key={index} {...post} />
        ))}
      </main>
    </div>
  );
}

export default App;
