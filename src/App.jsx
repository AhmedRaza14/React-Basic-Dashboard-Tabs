import { useState } from 'react'
import './App.css'
import Profile from './Profile'
import Orders from './Orders'
import Settings from './Settings'

function App() {
  const [activetab, setActivetab] = useState("")

  const renderContent = () => {
    if (activetab === "profile") return <Profile />
    if (activetab === "settings") return <Settings />
    if (activetab === "orders") return <Orders />
  }

  return (
    <div>
      <h1>Dashboard</h1>

      <div
      style={{
        display: 'flex',
        // justifyContent: 'space-evenly',
        // width: '600px',
        justifyContent: 'center',
        gap: '70px',
        margin: '80px',

        

      }}
      >
        <button
          className={`btnn ${activetab === "profile" ? "active" : ""}`}
          style={{
            width: '90px',
            height: '50px',
            border: '1px solid lightseagreen',
            borderRadius: '15px',
            backgroundColor: 'lightseagreen',
            fontSize: '17px',
            padding: '5px',

          }}
          onClick={() => setActivetab("profile")}>Profile</button>
        <button 
          className={`btnn ${activetab === "settings" ? "active" : ""}`}
          style={{
            width: '90px',
            height: '50px',
            border: '1px solid greenyellow',
            borderRadius: '15px',
            backgroundColor: 'greenyellow',
            fontSize: '17px',
            padding: '5px',

          }}
          onClick={() => setActivetab("settings")}>Settings</button>
        <button 
          className={`btnn ${activetab === "orders" ? "active" : ""}`}
          style={{
            width: '90px',
            height: '50px',
            border: '1px solid darkgoldenrod',
            borderRadius: '15px',
            backgroundColor: 'darkgoldenrod',
            fontSize: '17px',
            padding: '5px',

          }}
          onClick={() => setActivetab("orders")}>Orders</button>
      </div>

      {renderContent()}   
    </div>
  )
}

export default App