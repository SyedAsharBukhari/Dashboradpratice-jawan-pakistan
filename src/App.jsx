import Maincontent from "./components/maincontent/Maincontent"
import { Sidebar } from "./components/sitebar/Sitebar"


const App = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64">
        <Sidebar/>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <Maincontent/>
      </div>
    </div>
  )
}

export default App