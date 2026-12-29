import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count1, setCount1] = useState(0)
  const [count2, setCount2] = useState(0)
  const [count3, setCount3] = useState(0)
  const [count4, setCount4] = useState(0)
  const [count5, setCount5] = useState(0)
  const [activeButton, setActiveButton] = useState(null);

  return (
    <div className="container">

      <h1>Gapaian jarak lokasi antar : Lowokwaru</h1>

      <section id="center">
      <h4>Budi Gacoan min[10]
      {count1 >= 10 && " - Minimal order terpenuhi untuk melakukan pemberangkatan!"}</h4>
        <button
          type="button"
          className={count1 >= 10 ? "counter success" : "counter"}
          disabled={activeButton !== null && activeButton !==1}
          onClick={() => {
            setActiveButton(1)
            setCount1((count1) => count1 + 1)
          }}
        >
          Count is {count1}
        </button>
        {activeButton === 1 && (
          <button
            type="button"
            onClick={() => {
              setCount1(0)
              setActiveButton(null)
            }}
          >
            Cancel
        </button>
)}
      </section>

      <section id="center">
      <h4>Sri Seblak min[4]
      {count2 >= 4 && " - Minimal order terpenuhi untuk melakukan pemberangkatan!"}
      </h4>
        <button
          type="button"
          className={count2 >= 4 ? "counter success" : "counter"}
          onClick={() => {
            setActiveButton(2)
            setCount2((count2) => count2 + 1)
          }}
          disabled={activeButton !== null && activeButton !==2}
        >
          Count is {count2}
        </button>

        {activeButton === 2 && (
          <button
            type="button"
            onClick={() => {
              setCount2(0)
              setActiveButton(null)
            }}
          >
            Cancel
          </button>
)}
      </section>

      <section id="center">
      <h4>Arki Ayam Geprek min[7]
      {count3 >= 7 && " - Minimal order terpenuhi untuk melakukan pemberangkatan!"}
      </h4>
        <button
          type="button"
          className={count3 >= 4 ? "counter success" : "counter"}
          onClick={() => {
            setActiveButton(3)
            setCount3((count3) => count3 + 1)
          }}
          disabled={activeButton !== null && activeButton !==3}
        >
          Count is {count3}
        </button>

        {activeButton === 3 && (
          <button
            type="button"
            onClick={() => {
              setCount3(0)
              setActiveButton(null)
            }}
          >
            Cancel
          </button>
)}
      </section>

      <section id="center">
      <h4>Salim Sate Ayam min[5]
      {count4 >= 5 && " - Minimal order terpenuhi untuk melakukan pemberangkatan!"}
      </h4>
        <button
          type="button"
          className={count4 >= 4 ? "counter success" : "counter"}
          onClick={() => {
            setActiveButton(4)
            setCount4((count4) => count4 + 1)
          }}
          disabled={activeButton !== null && activeButton !==4}
        >
          Count is {count4}
        </button>

        {activeButton === 4 && (
          <button
            type="button"
            onClick={() => {
              setCount4(0)
              setActiveButton(null)
            }}
          >
            Cancel
          </button>
)}
      </section>

      <section id="center">
      <h4>Andi Nasi Goreng min[4]
      {count5 >= 5 && " - Minimal order terpenuhi untuk melakukan pemberangkatan!"}
      </h4>
        <button
          type="button"
          className={count5 >= 5 ? "counter success" : "counter"}
          onClick={() => {
            setActiveButton(5)
            setCount5((count5) => count5 + 1)
          }}
          disabled={activeButton !== null && activeButton !==5}
        >
          Count is {count5}
        </button>

        {activeButton === 5 && (
          <button
            type="button"
            onClick={() => {
              setCount5(0)
              setActiveButton(null)
            }}
          >
            Cancel
          </button>
)}
      </section>
      
    </div>
  )
}

export default App
