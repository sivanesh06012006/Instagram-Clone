import React, { useEffect, useState } from 'react'

function Posts() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/posts')
      .then((data) => data.json())
      .then((data => { setPosts(data) }))
      .catch(error => console.log(error))
  }, []);


  return (
    <div className='boxpost'>
      {posts.length > 0 ? (
        <div>
          {posts.map((post)=>(
            <div className='post' key={post.id}>
              <div className='d-flex'>
                <img className='dp' src={post.user.profile_pic} alt="profile-picture" />
                <h5>{post.user.username}</h5>
              </div>
              <img className='image' src={post.image} alt="" />
              <div className=' comment  d-flex'>
              <i className="bi bi-heart-fill"></i>
              <i className="bi bi-chat-fill"></i>
              <i className="bi bi-send-plus"></i>
              </div>
              <div>
                <b>{post.likes} Likes</b>
              </div>
              <p>{post.caption}</p>

            </div>
          ))}
        </div>
      ) : (
        <div>
          Loading posts
        </div>
      )}
    </div>
          )
     
}

export default Posts