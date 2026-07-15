import React from 'react'
import { useNavigate } from 'react-router-dom'


function sidebar() {
    const navigate=useNavigate();
    return (
        <div className='position-fixed'>
         <div className='sidebar1'>
            <img className='logo-text' src="/src/assets/instlogo.png" alt="" />
           
            <div>  <img style={{ width: 50, marginLeft:0,paddingLeft:0}} src="src/assets/home.webp" alt="" /> Home</div>

            <div> <i className="bi bi-search"></i>search</div>
            <div><i className="bi bi-compass"></i>Explore</div>
            <div><i className="bi bi-play-btn-fill"></i>Reels</div>
            <div><i className="bi bi-chat-fill"></i>Messages</div>
            <div><i className="bi bi-heart-half"></i>Notification</div>
            <div><i className="bi bi-file-plus"></i>Create</div>
            <div onClick={()=>{navigate('/Profile')}}><i className="bi bi-person-circle"></i>Profile</div>

        </div>



        <div className='sidebar2'>
            <div><i className="bi bi-threads"></i>Threads</div>
            <div><i className="bi bi-list"></i>More</div>
        </div>

        </div>
       
    )
}

export default sidebar