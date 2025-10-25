import React from 'react'
import Todo from './components/Todo'

const App = () => {
  return (
<div 
      className="min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: 'url("https://i.pinimg.com/736x/6b/1e/14/6b1e14112f9f7a42b2030f7da534d4b7.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >      <Todo/>
    </div>
  )
}

export default App
