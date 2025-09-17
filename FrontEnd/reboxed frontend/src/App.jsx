import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <button onClick={() => setCount(count+1)} style={{backgroundSize:"cover",backgroundColor:"blue",height:"30px",color:"white",display:"flex",justifyContent:"center"}}>Increment</button>
    <div style={{textAlign:'center',fontSize:'30px'}}>{count}</div>
    </>
  )
}

export default App
