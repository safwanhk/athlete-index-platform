import Link from "next/link";
import { notFound } from "next/navigation";
import { athletes } from "@/data/athletes";
import { getAthleteProfileById } from "@/data/athleteProfiles";
import ProfileHeader from "@/components/profile/ProfileHeader";
import VideoSection from "@/components/profile/VideoSection";
import VideoLibrary from "@/components/profile/VideoLibrary";
import AthleteStats from "@/components/profile/AthleteStats";
import ContactSection from "@/components/profile/ContactSection";

export function generateStaticParams() {
  return athletes.map((athlete) => ({ id: athlete.id }));
}

export default async function AthleteProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profile = getAthleteProfileById(id);

  if (!profile) notFound();

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      <Link href="/athletes" className="inline-block text-sm text-gray-500 hover:text-gray-900 underline">
        Back to Index
      </Link>

      <ProfileHeader
        name={profile.name}
        position={profile.position}
        gradYear={profile.gradYear}
        tagline={profile.tagline}
      />

      <VideoSection title={profile.mainVideo.title} videoUrl={profile.mainVideo.url} />

      <VideoLibrary videos={profile.videos} />

      <AthleteStats stats={profile.stats} />

      <ContactSection contactEmail={profile.contactEmail} />
    </main>
  );
}
