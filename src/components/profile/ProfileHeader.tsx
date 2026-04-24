type ProfileHeaderProps = {
  name: string;
  position: string;
  gradYear: string;
  tagline: string;
};

export default function ProfileHeader({ name, position, gradYear, tagline }: ProfileHeaderProps) {
  return (
    <section className="space-y-2">
      <h1 className="text-3xl font-bold text-gray-900">{name}</h1>
      <p className="text-sm text-gray-600">
        {position} · Class of {gradYear}
      </p>
      <p className="text-sm text-gray-500">{tagline}</p>
    </section>
  );
}
