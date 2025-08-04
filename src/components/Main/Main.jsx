import React from 'react'
import './Main.css'
import { assets } from '../../assets/assets/assets'

const Main = () => {
  return (
    <div className='main'>
        <div className="nav">
            <p>AI help</p>
            <img src={assets.user_icon} alt="" />
        </div>
<div className="maincontainer">
    <div className="greet">
        <p><span>Hellow AI</span></p>
        <p>How can i help u</p>

    </div>
    <div className="cards">
        <div className="card">
            <p>Suggest bueatifull places to see on an upcoming Read trip</p>
            <img src={assets.compass_icon} alt="" />
        </div>
        <div className="card">
            <p>Suggest bueatifull places to see on an upcoming Read trip</p>
            <img src={assets.bulb_icon} alt="" />
        </div>
        <div className="card">
            <p>Suggest bueatifull places to see on an upcoming Read trip</p>
            <img src={assets.message_icon} alt="" />
        </div>
        <div className="card">
            <p>Suggest bueatifull places to see on an upcoming Read trip</p>
            <img src={assets.code_icon} alt="" />
        </div>
    </div>
    <div className="main-bottom">
        <div className="search-box">
            <input type="text" placeholder='Enter prompt here' />
            <div>
                <img src={assets.gallery_icon} alt="" />
                <img src={assets.mic_icon} alt="" />
                <img src={assets.send_icon} alt="" />
            </div>
        </div>
        <p className="bottom-info">
            lehkg
        </p>
    </div>
</div>
    </div>
  )
}

export default Main