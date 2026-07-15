import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Suggestion() {

  const [profile, setProfile] = useState(null)
  const [Suggestion, setSuggestion] = useState([])

  useEffect(() => {

    fetch('http://localhost:3000/profile')

      .then((data) => data.json())
      .then((data) => setProfile(data))
      .catch((err) => console.log(err))

    fetch('http://localhost:3000/suggestion')

      .then((data) => data.json())
      .then((data) => setSuggestion(data))
      .catch((err) => console.log(err))



  }, []);

  const handleFollow = async (id, username) => {
    axios.post('http://localhost:3000/followers', { id, username })
      .then(alert("followed"))
      .catch(err => console.log(err))
       }

  return (
    <div>

      <div className='suggestions'> {profile ?

        <div className='d-flex'>
          <img className='dp' src={profile.profile_pic} alt="profile-picture" />
          <h5>{profile.username}</h5>
          <small className='castle'>switch</small>
        </div>


        : <p>Loading</p>}

        <div className='you'>
          <p>Suggested for you</p>
          <b>see All</b>
        </div>

        {Suggestion.length > 0 ? (
          <div>
            {Suggestion.map((suggestions) => (
              <div className='' key={suggestions.id}>
                <div className='d-flex'>
                  <img className='dp' src={suggestions.profile_pic} alt="profile-picture" />
                  <h5>{suggestions.username}</h5>
                  <a className='text-primary ms-auto' onClick={()=>handleFollow(suggestions.id, suggestions.username)}>Follow</a>
                </div>



              </div>
            ))}
          </div>
        ) : (
          <div>
            Loading posts
          </div>
        )}
      </div>


    </div>
  )
}

export default Suggestion