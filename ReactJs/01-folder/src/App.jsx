import React from 'react'

const App = () => {

  const name = "Yug"
  const age = 20;

  return (
    <div>
      <div className="card">
        <h1>Hello {name}</h1>
        <h2>I am {age} year old.</h2>
      </div>
    </div>
  )
}

export default App
