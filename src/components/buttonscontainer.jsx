import style from './ButtonsContainer.module.css';

function ButtonsContainer({ onButtonPress}) {
  const buttons = [
    { label: 'C', value: 'C' },
    { label: '1', value: '1' },
    { label: '2', value: '2' },
    { label: '+', value: '+' },
    { label: '3', value: '3' },
    { label: '4', value: '4' },
    { label: '-', value: '-' },
    { label: '5', value: '5' },
    { label: '6', value: '6' },
    { label: '*', value: '*' },
    { label: '7', value: '7' },
    { label: '8', value: '8' },
    { label: '/', value: '/' },
    { label: '=', value: '=' },
    { label: '9', value: '9' },
    { label: '0', value: '0' },
    { label: '.', value: '.' },
    { label: ',', value: ',' },
    // Add more buttons as needed
  ];
  return (
    <div className={style.buttonscontainer}>
      {buttons.map((button, index) => (
        <button key={button.value} className={style.btn} onClick={() => onButtonPress(button.value)}  >
          {button.label}
        </button>
      ))}
    </div>
  );
}

export default ButtonsContainer;