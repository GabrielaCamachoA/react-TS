// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'     

import './App.css'
import { Button } from './components/Button'
import { ButtonColor } from './components/Button/iButton'

function App() {

  return (
    <>
    <div className='flex gap-2'>
      <Button color={ButtonColor.Success} label='Sucess'/>
      <Button color={ButtonColor.Warning} label='Warning'/>
      <Button color={ButtonColor.Error} label='Error'/>
    </div>
  
    </>
      
  )
}

export default App
