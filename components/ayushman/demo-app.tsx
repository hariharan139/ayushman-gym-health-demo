'use client'
import dynamic from 'next/dynamic'
const ClientApp = dynamic(() => import('./router'), { ssr: false, loading: () => <div className="loading-screen">AYUSHMAN <span>HEALTH & FITNESS</span></div> })
export default function DemoApp(){ return <ClientApp /> }
