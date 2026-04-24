type ContactSectionProps = {
  contactEmail: string;
};

export default function ContactSection({ contactEmail }: ContactSectionProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
      <a
        href={`mailto:${contactEmail}`}
        className="inline-flex items-center justify-center border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-colors"
      >
        Contact Athlete
      </a>
      <p className="text-xs text-gray-500">{contactEmail}</p>
    </section>
  );
}
