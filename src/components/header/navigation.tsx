import { Search, Sun, Moon } from 'lucide-react';
import "./navigation.css"

function Navigation() {

  return (
    <>
      <nav style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: "20px", color: "white" }}>
        <div>
          <h1>CorreaPoke</h1>
        </div>

        <div>
            <label style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center"}}>
              <input type="search" />
              <Search size={30} color='white' style={{ cursor: "pointer" }}/>
            </label>
        </div>

        <div>
          <Sun />
          <Moon />
        </div>
      </nav>

    </>
  )
}

export default Navigation