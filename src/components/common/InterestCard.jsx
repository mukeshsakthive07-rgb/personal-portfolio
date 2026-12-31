import {
  Brain, Bot, ScanFace, Cpu, Code2, Workflow
} from 'lucide-react';
import GlassCard from './GlassCard';

const icons = {
  Brain,
  Bot,
  ScanFace,
  Cpu,
  Code2,
  Workflow,
};

export default function InterestCard({ interest }) {
  const Icon = icons[interest.icon] || Code2;

  return (
    <GlassCard className="flex items-center gap-4">
      <div className="rounded-xl bg-primary/10 p-3 text-primary">
        <Icon size={26} />
      </div>

      <h3 className="font-heading text-lg font-semibold">
        {interest.name}
      </h3>
    </GlassCard>
  );
}
