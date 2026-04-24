import { notFound } from "next/navigation";
import { athletes } from "@/data/athletes";
import VideoGallery from "@/components/VideoGallery";

export function generateStaticParams() {
  return athletes.map((a) => ({ id: a.id }));
}

export default async function AthletePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const athlete = athletes.find((a) => a.id === id);
  if (!athlete) notFound();

  const [mainVideo, ...galleryVideos] = athlete.videos;
  const displayedGalleryVideos = galleryVideos.slice(0, 4);

  const stats = [
    { label: "Height", value: athlete.height },
    { label: "Weight", value: athlete.weight },
    { label: "School", value: athlete.school },
    { label: "Grad Year", value: String(athlete.graduationYear) },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{athlete.name}</h1>
        <p className="text-sm text-gray-500 mt-1">{athlete.position}</p>
      </div>

      {mainVideo && (
        <div className="space-y-2">
          <div className="aspect-video rounded overflow-hidden bg-gray-100 border border-gray-200">
            <iframe
              src={mainVideo.url}
              title={mainVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
          <p className="text-sm text-gray-600">{mainVideo.title}</p>
        </div>
      )}

      <div className="border border-gray-200 bg-white p-4">
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-xs text-gray-400 uppercase tracking-wide">{stat.label}</p>
              <p className="text-sm text-gray-900 mt-1">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      {displayedGalleryVideos.length >= 2 && (
        <VideoGallery videos={displayedGalleryVideos} />
      )}

      <div>
        <button className="w-full bg-gray-900 text-white text-sm font-medium py-2.5">
          Contact Athlete
        </button>
      </div>
    </div>
  );
}
