import { useState, useEffect, useCallback } from 'react'
import { bookingsAPI } from '../api'

export function useBookings(userId) {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading]   = useState(true)

  const fetch = useCallback(() => {
    if (!userId) return
    setLoading(true)
    bookingsAPI.getByUser(userId).then(data => {
      setBookings(Array.isArray(data) ? data : [])
      setLoading(false)
    })
  }, [userId])

  useEffect(() => { fetch() }, [fetch])

  return { bookings, loading, refetch: fetch }
}
