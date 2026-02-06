import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    if (!search) return
    navigate(`/detail/${search}`)
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Home</h1>

      <input
        type="text"
        placeholder="Buscar por id..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={handleSearch}>
        Buscar
      </button>
    </div>
  )
}

export default Home
