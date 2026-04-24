type VideoItem = {
  title: string;
  url: string;
};

type VideoLibraryProps = {
  videos: VideoItem[];
};

export default function VideoLibrary({ videos }: VideoLibraryProps) {
  if (videos.length === 0) return null;

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-gray-900">Video Library</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {videos.slice(0, 3).map((video, index) => (
          <div key={`${video.title}-${index}`} className="border border-gray-200 bg-white p-3 space-y-2">
            <p className="text-xs text-gray-500 uppercase tracking-wide">{video.title}</p>
            <div className="aspect-video w-full bg-gray-100 rounded overflow-hidden">
              <iframe
                src={video.url}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full rounded"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
