import React from 'react'
import { Bookmark } from 'react-feather'
const card = () => {
  return (
    <div>
      <div className='card'>
        <div className="top">
          <img src="https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg" alt="Card Image"></img>
          <button>save<Bookmark size={12} /></button>
          <div className="center">
            <h3>Amazon<span>s days ago</span></h3>
            <h2>senior UI/UX designer</h2>
            <div>
              <h4>part time</h4>
              <h4>senior level</h4>
            </div>
          </div>
          <div className="bottom">
              <div>
                  <h3>$129/hr</h3>
                  <p>mumbai,india</p>
                </div>
                <button>apply now</button>
              
          </div>
        </div>  
      </div>
    </div>
  )
}

export default card
