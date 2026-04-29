// components/WebsiteDisplay.tsx
'use client'

import React from 'react'

interface WebsiteDisplayProps {
  htmlCode: string | null
  brandName: string
  recommendations?: { hosting: string; price: string; features: string }[]
}

export function WebsiteDisplay({ htmlCode, brandName, recommendations }: WebsiteDisplayProps) {
  if (!htmlCode) {
    return <p className="text-zinc-500 text-sm">Website not generated yet.</p>
  }

  return (
    <div>
      <h4 className="font-bold mb-2">Website Preview:</h4>
      <div className="w-full h-64 bg-background border border-border rounded-lg overflow-hidden relative mb-4">
        <iframe srcDoc={htmlCode} className="w-full h-full border-none"></iframe>
        <a
          href={`data:text/html;base64,${btoa(htmlCode)}`}
          download={`${brandName}-website.html`}
          className="absolute bottom-2 right-2 px-3 py-1 bg-primary text-white text-xs rounded-md hover:bg-primary/90"
        >
          Download HTML
        </a>
      </div>
      {recommendations && recommendations.length > 0 && (
        <div className="mt-4">
          <h4 className="font-bold mb-2">Hosting Recommendations:</h4>
          <ul className="list-disc list-inside text-sm text-zinc-300">
            {recommendations.map((rec, idx) => (
              <li key={idx}><strong>{rec.hosting}:</strong> {rec.price} - {rec.features}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
