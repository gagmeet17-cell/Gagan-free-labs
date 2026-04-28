const ITEMS = ['Web Tools', 'Desktop Apps', 'Mobile Apps', 'Open Source', 'MIT License', 'SHA-256 Verified', 'CDN Delivered', 'Always Free']

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS]
  return (
    <div className="marquee-strip">
      <div className="marquee-inner">
        {doubled.map((item, i) => <div key={i} className="marquee-item">{item}</div>)}
      </div>
    </div>
  )
}
