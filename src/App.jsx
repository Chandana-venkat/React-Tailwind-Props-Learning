// import { useState } from "react";
// import Button from "./Components/button";

// function App(){
//    const [count ,setCount]=useState(0);
//    return(
//     <>
//     <div className="p-8">
//     <h1 className="text-red-500"> unified mentor</h1>
//     <Button label="Primary"> </Button>
//     <Button label="Secondary" ></Button>

//     </div>
//     </>
//    );
// }
// export default App;



// import "./App.css";
// import useFetch from "../src/hooks/usefetch";
// function App() {
//   const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users"
//   );
//   return (
//     <>
//       <div>
//         <h1>Unified emntor</h1>
//         <h2>Data fetching App</h2>

//         {loading && (
//           <p className="text-lg text-gray-500">
//             Loading...
//           </p>
//         )}

//         {error && (
//           <p className="text-lg text-red-500">
//             Error: {error}
//           </p>
//         )}

//         {data && (
//           <ul className="bg-white shadow-md rounded p-6 space-y-2 w-72">
//             {data.map((item) => (
//               <li
                
//                 className="border-b  border-gray-200 last:border-none py-1"
//               >
//                 {item.name}
//               </li>
                 
//             ))}
//                </ul>
       
//         )}
//       </div>
//     </>
//   );
// }

// export default App;


import "./App.css";
import { useContext } from "react";
import { AppContext } from "./Context/AppContext";

function App() {
  const { state, toggleTheme } = useContext(AppContext);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center ${
        state.theme === "light"
          ? "bg-white text-black"
          : "bg-gray-800 text-white"
      }`}
    >
      <h1 className="text-4xl font-bold mb-4">Unified Mentor</h1>
      <h2 className="text-lg font-bold mb-4">Context API with Vite</h2>

      <p className="text-lg mb-4">Current theme: {state.theme}</p>

      <button 
       className ="bg-blue-500 text-white  hover:bg-blue-700 rounded px-4 py-2"onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

export default App;
