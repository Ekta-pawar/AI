import React, { createContext } from 'react';

import generate from '../gemini'; 

export const DataContext = createContext();

const User = ({ children }) => {
  let [prompt1, setPrompt1] = React.useState("listening...");
  let [speaking, setSpeaking] = React.useState(false);
  let [response, setResponse] = React.useState(false);


  function speak(text){
     
    let text_speak=new SpeechSynthesisUtterance(text);
    text_speak.volume=1;
    text_speak.rate=1;
    text_speak.pitch=1;
    text_speak.lang = 'en-IN'; // Set language to Hindi
    window.speechSynthesis.speak(text_speak);
  
  }
 async function aiResponse(prompt) {
   
  let text=await generate(prompt)
 let newText=text.split("**")&&text.split("*")&&text.replace("google","Ekta").replace("Google","Ekta");

 setPrompt1(newText);
  speak(newText);
 setResponse(true);
 setTimeout(() => {
    setSpeaking(false);
  }, 5000); // Reset response after 5 seconds
  
}
let SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = new SpeechRecognition();
 recognition.onresult = (e) => {
let currentIndex = e.resultIndex;
let transcript = e.results[currentIndex][0].transcript;
setPrompt1(transcript);
tack(transcript.toLowerCase() );
 }
function tack(command){
if(command.includes("open")&&command.includes("Youtube")){
  window.open("https://www.youtube.com/","_blank");
  speak("Opening Youtube");
  setPrompt1("Opening Youtube");
   setTimeout(() => {
    setSpeaking(false);
  }, 5000); 
}
if(command.includes("open")&&command.includes("Google")){
  window.open("https://www.google.com/","_blank");
  speak("Opening Google");
  setPrompt1("Opening Google");
   setTimeout(() => {
    setSpeaking(false);
  }, 5000); 
}
if(command.includes("open")&&command.includes("Facebook")){
  window.open("https://www.facebook.com/","_blank");
  speak("Opening Facebook");
  setPrompt1("Opening Facebook");
   setTimeout(() => {
    setSpeaking(false);
  }, 5000); 
}
else{
  aiResponse(command);
 
}
}
 let value = { recognition, speaking, setSpeaking, prompt1, setPrompt1, response,setResponse  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export default User;

