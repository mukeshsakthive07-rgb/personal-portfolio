import education from '../data/education.json';
import SectionHeading from '../components/common/SectionHeading';
import EducationTimeline from '../components/education/EducationTimeline';

export default function Education() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">

      <SectionHeading
        eyebrow="Academic Journey"
        title="Education"
        description="The academic foundation behind my engineering journey."
      />

      <EducationTimeline education={education} />

    </section>
  );
}
