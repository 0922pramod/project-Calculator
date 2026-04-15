import style from './App.module.css';
import ButtonsContainer from './components/buttonscontainer';
import Display from './components/Display';
import { useState } from 'react';

function App() {
  const [calval, setCalval] = useState('');
  const onButtonPress=(buttonText)=>{
    if (buttonText==="C"){
      setCalval('');

    }else if(buttonText==='='){
      try {
        const result=eval(calval);
        setCalval(result);
      } catch (error) {
        setCalval('Error');
      }

    }else{
      const newDisplayvalue=calval+buttonText;
      setCalval(newDisplayvalue);
    }
  }

  return (
    <div className={style.calculator}>
      <Display displayvalue={calval}></Display>
      <ButtonsContainer onButtonPress={onButtonPress}></ButtonsContainer>

      
    </div>
  );
}

export default App
