// components/LogoDisplay.tsx
'use client'

import React from 'react'

interface LogoDisplayProps {
  logos: { name: string; svg: string }[]
  brandName: string
}

export function LogoDisplay({ logos, brandName }: LogoDisplayProps) {
  if (!logos || logos.length === 0) {
    return <p className="text-zinc-500 text-sm">No logos generated yet.</p>
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      {logos.map((logo, idx) => (
        <div key={idx} className="bg-background border border-border rounded-lg p-3 flex flex-col items-center justify-between">
          <div dangerouslySetInnerHTML={{ __html: logo.svg }} className="w-24 h-24 mb-2 flex items-center justify-center" />
          <span className="text-xs text-zinc-400 text-center mb-2">{logo.name}</span>
          <a 
            href={`data:image/svg+xml;base64,${btoa(logo.svg)}`}
            download={`${brandName}-${logo.name.replace(/\s/g, '-')}.svg`}
            className="mt-auto px-3 py-1 bg-primary text-white text-xs rounded-md hover:bg-primary/90"
          >
            Download
          </a>
        </div>
      ))}
    </div>
  )
}
