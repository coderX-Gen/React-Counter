import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

// function App() {
//    const [count, setCount] = useState(0);

//   return (
   
//     <div id="app">
//       <h1>Hello World</h1>
//       <p>This is a sample React application.</p>
//       <h1>My favorite color is {color}!</h1>
//       <button
//         type="button"
//         onClick={() => setColor("blue")}
//       >Blue</button>
//     </div>
//   );
// }
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div id="app">
      <p >You clicked {count} times</p>
       <div id="cd">
       <button id="cb"  onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
      
    </div>
   
  );
}
export default Counter;
// const PersonCard = () => {
//   return (
//     <div id="yes">
//       <div className="w-80 bg-white rounded-2xl shadow-lg overflow-hidden">
//         {/* Image */}
//         <img
//           src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600"
//           alt="Person"
//                />
//                <hr></hr>
//         {/* Card Content */}
//         <div className="p-5">
//           <h2 className="text-2xl font-bold text-gray-800">John Doe</h2>
//           <p className="text-blue-600 font-medium">Frontend Developer</p>

//           <p className="mt-3 text-sm text-gray-600">
//             Passionate about building modern web applications using React and
//             Tailwind CSS.
//           </p>

//           <div className="mt-4 border-t pt-4 space-y-2 text-sm text-gray-700">
//             <p>
//               <span className="font-semibold">📧 Email:</span> john@example.com
//             </p>
//             <p>
//               <span className="font-semibold">📱 Phone:</span> +1 234 567 890
//             </p>
//             <p>
//               <span className="font-semibold">📍 Location:</span> New York, USA
//             </p>
//           </div>

//           <button className="mt-5 w-full rounded-lg bg-blue-600 py-2 text-white font-medium hover:bg-blue-700 transition">
//             View Profile
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PersonCard;