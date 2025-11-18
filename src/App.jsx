import { useState } from "react"

function App() {
  const [color, setcolor] = useState("black");


  return (
    <div className="h-screen w-full p-4 duration-200 flex flex-col justify-center  items-center " style={{ backgroundColor: color }}>

      <nav>
        <div className="  p-2 flex  items-center justify-between gap-5 fixed bottom-12 left-1/2 -translate-x-1/2 bg-gray-400 rounded-3xl">
          <div className="  h-10 w-32 flex items-center justify-center rounded-3xl bg-red-700 font-bold text-white border-2 border-white cursor-pointer active:scale-95"
            onClick={() => setcolor("red")}>Red</div>
          <div className="  h-10 w-32 flex items-center justify-center rounded-3xl bg-yellow-300 font-bold text-white border-2 border-white cursor-pointer active:scale-95 shadow-2xl" onClick={() => setcolor("yellow")}>Yellow</div>
          <div className="  h-10 w-32 flex items-center justify-center rounded-3xl bg-green-500 font-bold text-white border-2 border-white cursor-pointer active:scale-95 shadow-2xl" onClick={() => setcolor("green")} >Green</div>
          <div className="  h-10 w-32 flex items-center justify-center rounded-3xl bg-purple-300 font-bold text-white border-2 border-white cursor-pointer active:scale-95 shadow-2xl" onClick={() => setcolor("lavender")}>Lavender</div>
          <div className="  h-10 w-32 flex items-center justify-center rounded-3xl bg-black font-bold text-white border-2 border-white cursor-pointer active:scale-95 shadow-2xl" onClick={()=>setcolor("black")} >Black</div>
          <div className="  h-10 w-32 flex items-center justify-center rounded-3xl bg-orange-400 font-bold text-white  border-2 border-white cursor-pointer active:scale-95 shadow-2xl" onClick={() => setcolor("orange")}>Orange</div>
          <div className="  h-10 w-32 flex items-center justify-center rounded-3xl bg-amber-100 font-bold text-white border-2 border-white cursor-pointer active:scale-95 shadow-2xl" onClick={() => setcolor("#F5F5DC")}>Beige</div>
          <div className="  h-10 w-32 flex items-center justify-center rounded-3xl bg-purple-500 font-bold text-white  border-2 border-white cursor-pointer active:scale-95 shadow-2xl" onClick={() => setcolor("purple")}>Purple</div>
        </div>
      </nav>
    </div>
  )
}

export default App
