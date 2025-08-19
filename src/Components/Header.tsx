import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const Header = () => {
  const [query, useQuery] = useState('')

  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/items?search=${query}`)
    }
  }

  return (
    <header>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          onChange={(e) => {
            useQuery(e.target.value)
          }}
        />
        <button>Buscar</button>
      </form>
    </header>
  )
}
