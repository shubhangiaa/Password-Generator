import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setcharAllowed] = useState(false)
  const [capitalAllowed, setcapitalAllowed] = useState(false)
  const [smallAllowed, setsmallAllowed] = useState(false)
  const [password, setpassword] = useState("")

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = ""

    if (capitalAllowed) str += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if (smallAllowed) str += "abcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*_~"

    for (let i = 1; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setpassword(pass)
  }, [
    length,
    numberAllowed,
    charAllowed,
    capitalAllowed,
    smallAllowed,
    setpassword
  ])

  const copypasswordtoclipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 50)
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [
    length,
    capitalAllowed,
    smallAllowed,
    numberAllowed,
    charAllowed,
    setpassword
  ])

  return (
    <div className="min-h-screen sm:h-full w-full bg-slate-950 flex items-center justify-center px-4 py-8">

      {/* Main Card */}
      <div className="
  w-full
  max-w-md
  lg:max-w-6xl
  bg-slate-900
  border border-slate-700
  rounded-2xl
  shadow-2xl
  p-5
  sm:p-7
  lg:p-8
">
        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Password Generator
          </h1>

          <p className="text-slate-400 text-sm mt-2">
            Create a secure password with your preferred options
          </p>
        </div>


        {/* Password Display */}
        <div className="flex rounded-xl overflow-hidden border border-slate-700 bg-slate-800 mb-6">

          <input
            type="text"
            value={password}
            className="outline-none w-full py-3 px-4 bg-slate-800 text-slate-200 placeholder-slate-300 "
            placeholder="Your generated password"
            readOnly
            ref={passwordRef}
          />

          <button
            className="
              bg-indigo-600
              hover:bg-indigo-500
              active:bg-indigo-700
              active:scale-95
              transition-all
              duration-200
              text-white
              font-semibold
              px-5
              sm:px-7
              cursor-pointer
            "
            onClick={copypasswordtoclipboard}
          >
            COPY
          </button>

        </div>


        {/* Password Length */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-4">

          <div className="flex items-center justify-between mb-3">

            <label
              htmlFor="cursor"
              className="text-sm sm:text-lg font-medium text-slate-300"
            >
              Password Length
            </label>

            <span className="text-indigo-400 sm:text-lg font-bold text-lg">
              {length}
            </span>

          </div>

          <input
            type="range"
            min={3}
            max={25}
            value={length}
            id="cursor"
            className="w-full sm:text-lg  accent-indigo-500 cursor-pointer"
            onChange={(e) => {
              setlength(e.target.value)
            }}
          />

          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>3</span>
            <span>25</span>
          </div>

        </div>


        {/* Options */}
        <div>

          <h2 className="text-sm sm:text-lg font-semibold text-slate-300 mb-3">
            Password Options
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            {/* Numbers */}
            <label
              htmlFor="numberinput"
              className="flex items-center gap-3 p-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-750 hover:border-indigo-500 transition cursor-pointer"
            >
              <input
                type="checkbox"
                defaultChecked={numberAllowed}
                id="numberinput"
                onChange={() => {
                  setNumberAllowed((prev) => !prev)
                }}
                className="w-4 h-4 accent-indigo-500 cursor-pointer"
              />

              <div>
                <p className="text-sm sm:text-lg font-medium text-white">
                  Numbers
                </p>
                <p className="text-xs text-slate-500">
                  Include 0–9
                </p>
              </div>

            </label>


            {/* Special Symbols */}
            <label
              htmlFor="charinput"
              className="flex items-center gap-3 p-3 rounded-xl border border-slate-700 bg-slate-800 hover:border-indigo-500 transition cursor-pointer"
            >
              <input
                type="checkbox"
                defaultChecked={charAllowed}
                id="charinput"
                onChange={() => {
                  setcharAllowed((prev) => !prev)
                }}
                className="w-4 h-4 accent-indigo-500 cursor-pointer"
              />

              <div>
                <p className="text-sm sm:text-lg font-medium text-white">
                  Special Symbols
                </p>
                <p className="text-xs text-slate-500">
                  Include ! @ # $
                </p>
              </div>

            </label>


            {/* Capital Letters */}
            <label
              htmlFor="capitalinput"
              className="flex items-center gap-3 p-3 rounded-xl border border-slate-700 bg-slate-800 hover:border-indigo-500 transition cursor-pointer"
            >
              <input
                type="checkbox"
                defaultChecked={capitalAllowed}
                id="capitalinput"
                onChange={() => {
                  setcapitalAllowed((prev) => !prev)
                }}
                className="w-4 h-4 accent-indigo-500 cursor-pointer"
              />

              <div>
                <p className="text-sm sm:text-lg font-medium text-white">
                  Capital Letters
                </p>
                <p className="text-xs text-slate-500">
                  Include A–Z
                </p>
              </div>

            </label>


            {/* Small Letters */}
            <label
              htmlFor="smallinput"
              className="flex items-center gap-3 p-3 rounded-xl border border-slate-700 bg-slate-800 hover:border-indigo-500 transition cursor-pointer"
            >
              <input
                type="checkbox"
                defaultChecked={smallAllowed}
                id="smallinput"
                onChange={() => {
                  setsmallAllowed((prev) => !prev)
                }}
                className="w-4 h-4 accent-indigo-500 cursor-pointer"
              />

              <div>
                <p className="text-sm sm:text-lg font-medium text-white">
                  Small Letters
                </p>
                <p className="text-xs text-slate-500">
                  Include a–z
                </p>
              </div>

            </label>

          </div>

        </div>

      </div>

    </div>
  )
}

export default App