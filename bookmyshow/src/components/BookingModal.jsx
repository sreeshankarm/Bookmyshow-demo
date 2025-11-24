import React, { useState } from 'react'

export default function BookingModal({ movie, onClose }) {
  const [count, setCount] = useState(1)
  const [name, setName] = useState('')

  const total = count * movie.price

  function handleConfirm() {
    alert(`Booked ${count} tickets for ${movie.title} — Name: ${name || 'Guest'} — Total ₹${total}`)
    onClose()
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <header className="modal-header">
          <h2>Book — {movie.title}</h2>
          <button className="close" onClick={onClose}>✕</button>
        </header>

        <div className="modal-body">
          <p><strong>Genre:</strong> {movie.genre}</p>
          <p><strong>Duration:</strong> {movie.duration} mins</p>
          <p><strong>Price:</strong> ₹{movie.price} per ticket</p>

          <label className="field">
            Your name
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
          </label>

          <label className="field">
            Tickets
            <input type="number" min={1} max={10} value={count} onChange={e => setCount(Number(e.target.value))} />
          </label>

          <div className="summary">Total: <strong>₹{total}</strong></div>
        </div>

        <footer className="modal-footer">
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn" onClick={handleConfirm}>Confirm</button>
        </footer>
      </div>
    </div>
  )
}
