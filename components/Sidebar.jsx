'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
const items=[
  {href:'/',label:'Radar'},
  {href:'/gainers',label:'Gainers / Losers'},
  {href:'/catalysts',label:'Catalysts'},
  {href:'/volume-spikes',label:'Volume Spikes'},
  {href:'/portfolio',label:'Portfolio & Risk'},
  {href:'/orders',label:'Orders & Plan'},
  {href:'/logs',label:'Logs'},
]
export function Sidebar(){
  const p=usePathname()
  return(<aside className="sidebar">
    <div className="brand">GENYON</div>
    <nav className="nav">
      {items.map(i=>(<Link key={i.href} href={i.href} className={p===i.href?'active':''}>{i.label}</Link>))}
    </nav>
  </aside>)
}
