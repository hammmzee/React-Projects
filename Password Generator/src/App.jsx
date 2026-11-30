import { useState, useCallback, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(12)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState('')
  const [numAllowed, setNumberAllowed] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const timerRef = useRef(null)

  const min = 0
  const max = 20

  const percentage = ((length - min)/(max - min)) * 100;  

  const passwordGenerator = useCallback(() => {
    let pass = '';
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    
    if (numAllowed) {
      str = str + "0123456789";
    } 

    if (charAllowed) {
      str = str + "!@#$%^&*"
    }

    for (let i = 0; i < length; i++) {

      let characters = Math.floor(Math.random() * str.length)
      pass = pass + str.charAt(characters)

      
    }
    
    setPassword(pass)

  }, [length, numAllowed, charAllowed, setPassword])

 const copyPassword = async () => {
  if (!password) return // nothing to copy yet

  try {
    await navigator.clipboard.writeText(password)

    setShowToast(true)
    clearTimeout(timerRef.current) // handles rapid clicks
    timerRef.current = setTimeout(() => setShowToast(false), 2000)
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}
    

  return (
    <>
      <div className="min-h-screen bg-black flex flex-col items-center p-4 gap-6 w-full">
        {/* Heading with its own blue background */}
          <h1 className="text-zinc-100 font-bold text-[22px] break-words">
            Generate your password
          </h1>

        <div>
          <input 
            type='text'
            value={password}
            readOnly
            placeholder='generate Password'
            className='w-[350px] p-2 rounded-[10px] bg-white text-black outline-none'
          />
          <button className='bg-blue-500 text-amber-50 ml-[10px] p-2 rounded-[10px] active:scale-95 active:translate-y-1 transition-all duration-150'
          onClick={copyPassword}
          >
          Copy
          </button>  
        </div>

        <div className='flex col'>
            <input 
            type='range'
            min={min}
            max={max}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className='cursor-pointer'
            />
            <span className='text-amber-50 font-semibold mx-[25px]'>
              {length}
            </span>
            <span>
              <input 
              type="checkbox" 
              id='Numbers'
              checked={numAllowed}
              onChange={(e) => setNumberAllowed(e.target.checked)}
              className='cursor-pointer'
              />
              <label htmlFor="Numbers" className='text-amber-50 mx-[8px]'>
                Numbers
              </label>

              <input 
              type="checkbox" 
              id='Characters'
              checked={charAllowed}
              onChange={(e) => setCharAllowed(e.target.checked)}
              className='cursor-pointer ml-[10px]'
              />
              <label htmlFor="Characters" className='text-amber-50 mx-[8px]'>
                Special Characters
              </label>
                
            </span>
        </div>
        <button onClick={passwordGenerator}
        className='bg-blue-500 text-amber-50 p-2 rounded-[10px] active:scale-95 active:translate-y-1 transition-all duration-150'
        >
         Generate Password
        </button>
        <div
          className={`fixed top-5 right-5 bg-zinc-800 text-white px-5 py-3 rounded-lg shadow-lg
            transition-all duration-300 pointer-events-none
            ${showToast ? 'translate-x-0 opacity-100' : 'translate-x-[150%] opacity-0'}`}
        >
          ✓ Copied
        </div>
        </div>
    </>
  )
}

export default App
