import { useState } from "react";
import { Award } from "lucide-react";
import certificates from "../data/certifications.json";
import SectionHeading from "../components/common/SectionHeading";
import CertificateCard from "../components/certifications/CertificateCard";
import CertificatePreview from "../components/certifications/CertificatePreview";
import SEO from "../components/seo/SEO";

export default function Certifications() {
  const [category, setCategory] = useState("All");
  const [selectedCertificate, setSelectedCertificate] =
    useState(null);

  const categories = [
    "All",
    ...new Set(
      certificates.map((certificate) => certificate.category)
    ),
  ];

  const filteredCertificates =
    category === "All"
      ? certificates
      : certificates.filter(
          (certificate) =>
            certificate.category === category
        );

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SEO
        title="Certifications"
        description="View Mukesh's verified certifications, courses and technical workshops."
        path="/certifications"
      />
      <SectionHeading
        eyebrow="Continuous Learning"
        title="Certifications"
        description="Courses, workshops and verified credentials earned throughout my learning journey."
      />

      <div className="mt-10 flex flex-wrap gap-3">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`rounded-full border px-5 py-2 text-sm transition ${
              category === item
                ? "border-purple-500 bg-purple-600 text-white"
                : "border-white/10 text-zinc-400 hover:border-purple-500/50"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {filteredCertificates.length ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCertificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              onPreview={setSelectedCertificate}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-white/10 p-12 text-center">
          <Award
            size={48}
            className="mx-auto text-purple-400"
          />

          <h2 className="mt-4 text-xl font-semibold text-white">
            Certifications coming soon
          </h2>

          <p className="mt-2 text-zinc-400">
            Verified certificates will be displayed here.
          </p>
        </div>
      )}

      <CertificatePreview
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
