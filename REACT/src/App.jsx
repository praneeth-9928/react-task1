import { useState } from 'react'
import Subscribe from './subscribe/subscribe'
import Counter from './counter/counter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Counter>

    </Counter>
  <Subscribe></Subscribe>
      
    </>
  )
}

export default App
