import styles from './App.module.css';
import Display from './components/Display';
import ButtonsContainer from './components/ButtonsContainer';
import { useState } from 'react';


function App() { 
  
  const [calVal,setCalVal] =useState("");

  const clickButton =(buttonName) => {
    console.log("Button is clicked : ",buttonName)
    if(buttonName === 'C'){
      setCalVal("");
    } 
    else if(buttonName === '='){
      const result=eval(calVal);
      setCalVal(result);
    }
    else{
      const newDisplayValue=calVal + buttonName;
      setCalVal(newDisplayValue);
    }
  }
  return (
    <>
    <div className={styles.calculator}>
     <Display displayValue={calVal}></Display>
     <ButtonsContainer onButtonClick={clickButton}></ButtonsContainer>
    </div>
    </>
  )
}

export default App
