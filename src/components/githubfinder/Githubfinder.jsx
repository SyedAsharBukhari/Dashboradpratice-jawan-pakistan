import React, { useState } from 'react'
import { BiSearch, BiLoader } from 'react-icons/bi'
import { FaGithub, FaUsers, FaExternalLinkAlt } from 'react-icons/fa'

const Githubfinder = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const searchUsers = async (query) => {
    if (!query.trim()) {
      setUsers([])
      setSearched(false)
      return
    }

    setLoading(true)
    setSearched(false)

    try {
      const response = await fetch(`https://api.github.com/search/users?q=${query}`)
      const data = await response.json()
      setUsers(data.items || [])
      setSearched(true)
    } catch (error) {
      console.error('Error fetching users:', error)
      setUsers([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    searchUsers(searchTerm)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br  p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center text-white mb-12 ">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FaGithub size={48}  className='text-blue-600'/>
            <h1 className="text-5xl font-bold text-blue-600">GitHub Finder</h1>
          </div>
          <p className="text-xl opacity-90 text-blue-600">Discover GitHub users and explore their profiles</p>
        </div>

        <div className="b rounded-2xl p-8 mb-12 transform transition-all duration-300">
          <div className="flex gap-4 max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <BiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search GitHub users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-full focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-blue-700 transform transition-all duration-300 flex items-center gap-2"
            >
              <BiSearch size={20} />
              Search
            </button>
          </div>
        </div>

        {loading && (
          <div className="text-center text-white py-12">
            <BiLoader className="animate-spin mx-auto mb-4" size={48} />
            <p className="text-2xl font-semibold">Searching users...</p>
          </div>
        )}
        {searched && !loading && users.length === 0 && (
          <div className="text-center bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl p-12 text-white">
            <FaUsers size={64} className="mx-auto mb-4 opacity-50" />
            <h2 className="text-2xl font-bold mb-2">No users found</h2>
            <p className="text-lg opacity-90">Try a different search term!</p>
          </div>
        )}

        {!loading && users.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {users.map((user, index) => (
              <div
                key={user.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
                style={{
                  animation: `fadeInUp 0.5s ease ${index * 0.05}s both`
                }}
              >
                <div className="relative overflow-hidden group">
                  <img
                    src={user.avatar_url}
                    alt={user.login}
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <FaGithub size={20} className="text-blue-600" />
                    @{user.login}
                  </h2>

                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Visit Profile
                    <FaExternalLinkAlt size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !searched && users.length === 0 && (
          <div className="text-center bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl p-12 text-white">
            <BiSearch size={64} className="mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Start Your Search</h2>
            <p className="text-lg opacity-90">Enter a username to find GitHub users</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeInUp 0.8s ease;
        }
      `}</style>
    </div>
  )
}

export default Githubfinder