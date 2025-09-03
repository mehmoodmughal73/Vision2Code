import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-4 shadow-md bg-white/5 backdrop-blur-md">
      <Link to="/" className="text-2xl font-bold text-white">Vision2Code</Link>
      <div className="space-x-4">
        <Link to="/login" className="hover:underline">Login</Link>
        <Link to="/signup" className="bg-blue-600 px-4 py-1 rounded hover:bg-blue-700">Signup</Link>
      </div>
    </nav>
  )
}

export default Navbar
