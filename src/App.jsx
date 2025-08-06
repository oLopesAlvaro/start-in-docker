import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={'https://logos-world.net/wp-content/uploads/2021/02/Docker-Logo-2015-2017.png'} className="logo docker" alt="Docker logo" />
        </a>
      </div>

      <div style={{ margin: '20px 0', textAlign: 'center' }}>
        <p style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#0db7ed' }}>
          🚀 Sua aplicação está rodando com Docker!
        </p>
      </div>
    </>
  )
}

export default App
