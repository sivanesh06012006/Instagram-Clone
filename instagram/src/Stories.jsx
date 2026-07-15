import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Stories() {

  const [stories, setStories] = useState([])
  const navigate = useNavigate()
  let tot = 0;

  useEffect(() => {
    fetch('http://localhost:3000/story')
      .then((data) => data.json())
      .then((data) => setStories(data))
      .catch((err) => console.log(err))
  }, [])

  return (
    <div className='story'>
       

      <div style={{display:'none'}}>
        {tot = stories.length}
      </div>
      {stories.length > 0 ?
        (

          stories.map((story) => (
            <div key={story.id} style={{ marginRight: "30px" }} onClick={() => { navigate(`/story/${story.id}/${tot}`) }}>
              <div className='cir-border'>
                <img className='stdp' src={story.user.profile_pic} alt="" />
              </div>

              <p className='text-truncate' style={{ width: "40px" }}>{story.user.username}</p>
            </div>

          ))

        ) : (
          <p>Loading</p>
        )

      }

    </div>
  )
}

export default Stories