'use client'

import { useLang } from '@/components/LangProvider'

export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useLang().dict.error
  return (
    <div className="max-w-xl mx-auto px-5 py-20 text-center">
      <h1 className="text-[28px] font-semibold tracking-[-0.02em] m-0 mb-2">{t.title}</h1>
      <p className="text-base text-muted m-0 mb-7">{t.text}</p>
      <button type="button" onClick={reset} className="button-primary button-arrow">
        {t.retry}
      </button>
    </div>
  )
}
