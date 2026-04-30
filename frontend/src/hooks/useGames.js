import { useState, useEffect } from 'react'
import { gamesAPI } from '../api'

export function useGames() {
  const [games, setGames]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    gamesAPI.getAll().then(data => {
      if (data.error) setError(data.error)
      else setGames(Array.isArray(data) ? data : [])
      setLoading(false)
    })
  }, [])

  return { games, loading, error }
}

export function useGame(id) {
  const [game, setGame]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    if (!id) return
    gamesAPI.getOne(id).then(data => {
      if (data.error) setError(data.error)
      else setGame(data)
      setLoading(false)
    })
  }, [id])

  return { game, loading, error }
}
