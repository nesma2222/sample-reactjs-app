import { useState } from 'react'   //store and update data..re-renders the UI
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Content from "./components/content.jsx"
import Card from "./components/cards.jsx"
import Header from './components/header.jsx'


// export default App

// export default function MyApp() {
//   return ( <div>
       
  //  </div>  
//   );
// }


export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);    //logout default
//stores the currnt login status,updates login status
  return (
    <div>
      <Header />    

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}      
      </button>
      
      {/* Conditional Rendering */}
      {isLoggedIn && <Content username="Nesma" />}  

      {/* Composition */}
      <Card>
        <p>This content is inside Card</p>
      </Card>
    
    </div>
    

  );
}
