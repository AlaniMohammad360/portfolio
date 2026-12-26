import { useState } from 'react'
import videos from '../data/videos'
import Filterable from '../components/Filterable'
import { Title, card } from '../components/ui'

const embed = {
  youtube: (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`,
  vimeo: (id) => `https://player.vimeo.com/video/${id}?autoplay=1`,
}

// Loads the heavy iframe only after a click; until then it is just a poster.
function Video({ video }) {
  const [playing, setPlaying] = useState(false)
  const poster = video.poster || (video.provider === 'youtube' && `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`)
  return (
    <li className={card}>
      <div className="aspect-video overflow-hidden rounded bg-black">
        {playing ? (
          <iframe src={embed[video.provider](video.id)} title={video.title} className="h-full w-full"
            allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : (
          <button onClick={() => setPlaying(true)} aria-label={`Play ${video.title}`} className="relative h-full w-full text-white">
            {poster && <img src={poster} alt="" loading="lazy" className="h-full w-full object-cover" />}
            <span className="absolute inset-0 m-auto h-fit w-fit rounded-full bg-black/75 px-5 py-2">Play</span>
          </button>
        )}
      </div>
      <h2 className="mt-3 font-bold">{video.title}</h2>
      <p className="text-sm text-muted">{video.category}, {video.role}, {video.year}</p>
    </li>
  )
}

export default function Videos() {
  return (
    <>
      <Title>Video editing</Title>
      <Filterable items={videos} label="videos">
        {(list) => <ul className="grid gap-4 md:grid-cols-2">{list.map((v) => <Video key={v.id} video={v} />)}</ul>}
      </Filterable>
    </>
  )
}
