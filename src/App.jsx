import React, { useContext } from 'react';
import va from './assets/ai.png';
import './App.css';
import { CiMicrophoneOn } from 'react-icons/ci';
import { DataContext } from './context/user';
import flow1 from './assets/aiVoice.gif'; 
import speak1 from './assets/speak.gif'; 
function App() {
  let { recognition,speaking,setSpeaking, prompt1, response,setPrompt1,setResponse } = useContext(DataContext); // useContext expects the exact context object

  return (
    <div className="main">
      <img src={va} alt="Assistant avatar" id="assist" />
      <span>I'm your Adviser</span>
      {!speaking?<button onClick={() => { setPrompt1("Listening.."); setSpeaking(true); recognition.start(); setResponse(false);  }}>
        Click here <CiMicrophoneOn  style={{backgroundColor:'transparent'}}/>
      </button> : 
      <div className="mic">
          {!response?
            <img src={speak1} alt="Microphone On" id="speak" />:
            <img src={flow1} alt="AI Avatar" id="ai-gif" />}
          <p>{prompt1}</p>

      </div>}
    </div>
  );
}

export default App;
