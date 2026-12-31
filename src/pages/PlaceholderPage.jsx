import { useParams } from 'react-router-dom';
import SectionHeading from '../components/common/SectionHeading';

const titles = {
  about: 'About Me',
  education: 'Education',
  skills: 'Technical Skills',
  projects: 'Projects',
  experience: 'Experience',
  certifications: 'Certifications',
  achievements: 'Achievements',
  resume: 'Resume',
  contact: 'Contact',
};

export default function PlaceholderPage() {
  const { page } = useParams();
  const title = titles[page];

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="MUKESH Portfolio"
        title={title || 'Page Not Found'}
        description={title ? 'This section will be developed in an upcoming step.' : 'The requested page does not exist.'}
      />
    </section>
  );
}
