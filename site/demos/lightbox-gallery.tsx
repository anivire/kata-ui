import { Lightbox } from '@anivire/kata-ui'

const SHOTS = ['images/cover.svg', 'images/poster-1.svg', 'images/poster-2.svg', 'images/poster-3.svg'].map((src, i) => ({ src, thumb: src, title: `Screenshot ${i + 1}` }))

export default function LightboxGallery() {
  return (
    <div className="flex gap-2">
      {SHOTS.map((shot, index) => (
        <Lightbox key={shot.src} src={shot.src} title={shot.title} closeLabel="Close" gallery={{ items: SHOTS, index, prevLabel: 'Previous', nextLabel: 'Next' }}>
          <button type="button" className="cursor-zoom-in overflow-hidden rounded-lg">
            <img src={shot.src} alt={shot.title} className="h-16 w-24 object-cover" />
          </button>
        </Lightbox>
      ))}
    </div>
  )
}
