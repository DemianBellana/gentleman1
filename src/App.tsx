
import { Button, ColorRed } from './components';
  
function App() {

 
  const handleClick = () =>{
    console.log("cliquio todo")
  }

const dimeHola = () => {
  console.log("Hola")
}


  return (
    <>
    <ColorRed>
    <Button parentMethod={dimeHola}>My boton Rojo</Button>
    </ColorRed>
    <Button parentMethod={handleClick}>My boton normal</Button>
    </>
  )

 }

export default App;

