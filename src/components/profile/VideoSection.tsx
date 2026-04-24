type VideoSectionProps = {
  title: string;
  videoUrl: string;
};

export default function VideoSection({ title, videoUrl }: VideoSectionProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-gray-900">Main Video</h2>
      <p className="text-xs text-gray-500 uppercase tracking-wide">{title}</p>
      <div className="aspect-video w-full rounded overflow-hidden border border-gray-200 bg-gray-100">
        <iframe
          src={videoUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full rounded"
        />
      </div>
    </section>
  );
}
