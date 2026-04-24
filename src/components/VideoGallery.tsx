type Video = { title: string; url: string };

export default function VideoGallery({ videos }: { videos: Video[] }) {
  if (videos.length === 0) return null;

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Video Gallery</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {videos.map((video, i) => (
          <div key={i} className="border border-gray-200 bg-white">
            <div className="aspect-video bg-gray-100">
              <iframe
                src={video.url}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <div className="px-3 py-2 border-t border-gray-200">
              <p className="text-sm text-gray-700 font-medium truncate">{video.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
