import { useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";

// bisa ganti warna juga tapi di component code
// Tampilan untuk Button
// render semisal kalau button nya di pencet alert nya muncul
function App() {
  // render
  const [alertVisible, setAlertVisibility] = useState(false);

  return (
    <div>
      {alertVisible && (
        <Alert onClose={() => setAlertVisibility(false)}>
          Beep You Clicked the button !
        </Alert>
      )}
      <Button color="primary" onClick={() => setAlertVisibility(true)}>
        This is My Button
      </Button>
    </div>
  );
}

export default App;

// Tampilan Alert
// import React from "react";
// import Alert from "./components/Alert";

// function App(){
//   return (
//     <div>
//       <Alert>Hello World</Alert>
//     </div>
//   );
// }

// export default App;

// Tampilan List of Group
// import ListGroup from "./components/ListGroup";

// function App() {
//   let items = ["Jakarta", "Bandung", "Bali", "Semarang", "Bogor"];

//   const handleSelectItem = (item: string) => {
//     console.log(item);
//   };

//   return (
//     <div>
//       <ListGroup items={items} heading="Kota" onSelectItem={handleSelectItem} />
//     </div>
//   );
// }

// export default App;

// Tampilan Message
// import Message from "./Message";

// function App() {
//   return (
//     <div>
//       <Message />
//     </div>
//   );
// }

// export default App;

// Tampilan Utama
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <div className="App">
//       <div>
//         <a href="https://vitejs.dev" target="_blank">
//           <img src="/vite.svg" className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://reactjs.org" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </div>
//   )
// }

// export default App
