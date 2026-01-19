interface YouTubeVideoProps {
  url: string
  title?: string
}

export default function YouTubeVideo({ url, title }: YouTubeVideoProps) {
  if (!url) return null

  const getYouTubeVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/
    const match = url.match(regExp)
    return match && match[2].length === 11 ? match[2] : null
  }

  const videoId = getYouTubeVideoId(url)

  if (!videoId) {
    return null
  }

  return (
    <div className="w-full aspect-video bg-gray-100 rounded-lg overflow-hidden my-6">
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title || 'YouTube video player'}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
    </div>
  )
}
