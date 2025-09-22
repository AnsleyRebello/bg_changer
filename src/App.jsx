import { useState } from "react"


function App() {
  const [color,setColor] = useState("pink")  // \func

  return (
    <>
    <div className="w-full h-screen duration-200"
    style={{backgroundColor: color}}>
{/* The first {} tells JSX to evaluate a JavaScript expression.
Inside, you provide an object: { backgroundColor: color }.
Here, backgroundColor is the CSS property, and color is the JavaScript variable whose value will be u */}
    {/* inline css */}
    <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2" >
      <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
        <button
          onClick={() => setColor("red")} // callback
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: "red"}}
          >Red</button>
          <button
          onClick={() => setColor("green")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: "green"}}
          >Green</button>
          <button
          onClick={() => setColor("blue")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: "blue"}}
          >Blue</button>
          <button
          onClick={() => setColor("pink")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: "black"}}
          >Reset</button>

      </div>
    </div>
    </div> 
    </>
  )
}

export default App
