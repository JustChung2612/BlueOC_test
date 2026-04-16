import React, { useEffect } from 'react';
import './App.css';
import PostForm from './component/PostForm';
import { usePostStore } from './Zustand/usePostStore.js';

const App = () => {

  const { fetchAllPosts, posts, loading } = usePostStore();
  
  useEffect(() => {
    fetchAllPosts();
  },[])


  return (
    <>
      <div className='main' >
        <div className="posts" >
           <h1>Posts</h1>

          {posts?.map((data) => (
            <div className="post-card" key={data.id} >
              <div className="card-header">
                <span className="user-badge">User ID: {data.userId} </span>
                <span className="post-id">ID: {data.id} </span>
              </div>
              <h2 className="card-title">{data.title}</h2>
              <p className="card-body">{data.body}</p>
            </div>
          ))}

        </div>
        <PostForm/>

      </div>
    </>
  )
}

export default App