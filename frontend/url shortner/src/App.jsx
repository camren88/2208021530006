// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

// import { useState } from "react";
// import axios from "axios";
// import "./App.css";

// function App() {
//   const [originalUrl, setOriginalUrl] = useState("");
//   const [shortUrl, setShortUrl] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://127.0.0.1:8000/api/shorten/", {
//         original_url: originalUrl,
//       });
//       setShortUrl(`http://127.0.0.1:8000/api/${res.data.short_code}/`);
//     } catch (err) {
//       console.error(err);
//       alert("Error creating short URL");
//     }
//   };

//   return (
//     <div className="container">
//       <h1>🔗 URL Shortener</h1>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           value={originalUrl}
//           onChange={(e) => setOriginalUrl(e.target.value)}
//           placeholder="Enter your URL"
//         />
//         <button type="submit">Shorten</button>
//       </form>

//       {shortUrl && (
//         <div className="short-url">
//           <p>Your Short URL:</p>
//           <a href={shortUrl} target="_blank" rel="noreferrer">
//             {shortUrl}
//           </a>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/shorten/", {
        original_url: originalUrl,
      });
      setShortUrl(`http://127.0.0.1:8000/api/${res.data.short_code}/`);
    } catch (err) {
      console.error(err);
      alert("Error creating short URL");
    }
  };

  return (
    <div className="container">
      <h1>🔗 URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          placeholder="Enter your URL"
        />
        <button type="submit">Shorten</button>
      </form>

      {shortUrl && (
        <div className="short-url">
          <p>Your Short URL:</p>
          <a href={shortUrl} target="_blank" rel="noreferrer">
            {shortUrl}
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
