'use client'
import React from 'react'

export default function LevelDevil() {
  return (
    <div
      style={{
        display: 'grid',
        placeItems: 'center',
        minHeight: '100vh',
        background: '#0b0b12'
      }}
    >
      <iframe
        src="public/leveldevil/index.html"
        style={{
          width: 800,
          height: 480,
          border: 'none',
          borderRadius: 8,
          boxShadow: '0 0 12px rgba(0,0,0,0.4)'
        }}
        allow="gamepad *; fullscreen"
        title="Level Devil"
      />
    </div>
  )
}