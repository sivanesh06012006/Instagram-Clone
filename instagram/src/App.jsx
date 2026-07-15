import React from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggestion from './Suggestion'

function App() {
  return (
    <div className='container'>
      <div className='left'><Sidebar/></div>
      <div className='middle'><Feed/></div>
      <div className='right'><Suggestion/></div>
    </div>
  )
}

export default App