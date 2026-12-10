import { useEffect, useState } from 'react'
import { toWords } from 'number-to-words';
import './App.css'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('PKR')
  const [convertedAmount, setConvertedAmount] = useState(0)
  const [string, setString] = useState('')


const currencies = [
  { code: 'USD' },
  { code: 'PKR' },
  { code: 'EUR' },
  { code: 'GBP' },
  { code: 'AED' },
  { code: 'SAR' },
  { code: 'INR' },
  { code: 'JPY' },
  { code: 'CNY' },
  { code: 'CAD' },
  { code: 'AUD' },
  { code: 'CHF' },
  { code: 'SGD' },
  { code: 'HKD' },
  { code: 'NZD' },
];


  let fetchingData = async () => {
     try {
      const response = await fetch(`https://api.frankfurter.dev/v2/rate/${from}/${to}`);
      const data = await response.json()
      const converted = amount * data.rate
      const wordOutput = converted !== '' && !isNaN(converted) ? toWords(Number(converted)) : '';
      setConvertedAmount(converted)
      setString(wordOutput)
      console.log(data)

     } catch(error) {
        console.log("Error fetching data:", error);
     }
  } 

  // const wordOutput = convertedAmount !== '' && !isNaN(convertedAmount) ? toWords(Number(convertedAmount)) : '';



  return (
    <>
      <div className='relative min-h-screen w-full flex justify-center items-center flex-col bg-[#07070C]'>


        {/* Main heading */}
        <h1 className='absolute top-10 text-2xl font-bold text-[#C4B5FD]'>Currency convertor</h1>

        {/* the main container */}
        <div className='border-[1px] border-[#3A3A55] rounded-2xl h-[350px] w-[600px] flex flex-col items-center gap-[10px] bg-gradient-to-b from-[#1E1E2C] to-[#14141E] shadow-[0_25px_60px_-12px_rgba(0,0,0,0.9),0_0_50px_-10px_rgba(139,92,246,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]'>

          {/* Amount field */}
          <div className="flex flex-col items-center gap-[10px]">
            <label htmlFor="amount" className="text-sm font-medium text-[#A78BFA] pt-[10px] ">
              Amount
            </label>
            <input
              id="amount"
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-[320px] px-3.5 py-2 border border-[#34344A] text-[#F4F4F8] placeholder-[#6B6B80] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-[#8B5CF6] transition bg-[#0E0E16]"
            />
          </div>

          <div className='flex justify-center mt-[30px] gap-[20px] text-[#A1A1B5]'>
            <label>From</label>
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="border border-[#34344A] text-[#F4F4F8] rounded-md w-[100px] h-[25px] bg-[#0E0E16] focus:outline-none focus:border-[#8B5CF6]"
            >
              {currencies.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code}
                </option>
              ))}
            </select>

            <label>To :</label>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="border border-[#34344A] text-[#F4F4F8] rounded-md w-[100px] h-[25px] bg-[#0E0E16] focus:outline-none focus:border-[#8B5CF6]"
            >
              {
                currencies.map((currency) => (
                  <option key={currency.code} value={currency.code}>
                    {currency.code}
                  </option>
                ))
              }
            </select>


          </div>

          <div className='flex justify-center flex-col'>
            {/* Calculate button */}
             <button className='bg-[#3681fb] text-amber-50 h-[30px] w-[320px] flex justify-center items-center mt-[20px] rounded-xl active:translate-y-0.5 transition-transform duration-100 ease-out select-none mb-[20px]'
                    onClick={fetchingData}
             >
                Calculate
              </button> 

              <input
              value={convertedAmount}
              id='convertedAmount'
              type='number'
              readOnly
              className='w-[320px] px-3.5 py-2 border border-[#34344A] text-[#F4F4F8] placeholder-[#6B6B80] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-[#8B5CF6] transition bg-[#0E0E16]'
              >
              </input>
              
              <input
              value={string}
              id='string'
              type='text'
              readOnly
              className='w-[320px] px-3.5 mt-[10px] py-2 border border-[#34344A] text-[#F4F4F8] placeholder-[#6B6B80] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-[#8B5CF6] transition bg-[#0E0E16]'
              >
              </input>
          </div>

        </div>
        
      </div>

    </>
  )
}

export default App