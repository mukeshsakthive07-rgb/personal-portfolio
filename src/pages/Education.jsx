import education from '../data/education.json';
import SectionHeading from '../components/common/SectionHeading';
import EducationTimeline from '../components/education/EducationTimeline';
import SEO from '../components/seo/SEO';

export default function Education() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <SEO
        title="Education"
        description="Explore Mukesh's academic background in Electronics and Communication Engineering."
        path="/education"
      />

      <SectionHeading
        eyebrow="Academic Journey"
        title="Education"
        description="The academic foundation behind my engineering journey."
      />

      <EducationTimeline education={education} />

    </section>
  );
}
