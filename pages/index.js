import { useEffect, useState } from 'react'
import Head from 'next/head'
import { detectLanguage } from '../lib/languages'
import OpenGraphMeta from '../components/OpenGraphMeta'

const title = 'PartnerCheck — Coincidence Does Not Exist'
const description = 'Every phone number hides a color. Discover hidden patterns in your contacts.'

export default function Home() {
  const [locale, setLocale] = useState('')

  useEffect(() => {
    const lang = detectLanguage()
    setLocale(lang)
    // Full navigation: reliable on static export (avoids client-side data route fetch from /).
    window.location.replace(`/${lang}/`)
  }, [])

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <OpenGraphMeta title={title} description={description} locale={locale || undefined} path="/" />
      </Head>
      <div className="flex items-center justify-center min-h-screen bg-zinc-50 dark:bg-[#07070d]">
        <div className="animate-pulse text-violet-600 dark:text-violet-400/70 font-medium tracking-wide">PartnerCheck</div>
      </div>
    </>
  )
}

// Root is only a language redirect — skip site chrome until the locale page loads.
Home.getLayout = (page) => page
