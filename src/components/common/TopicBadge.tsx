import {
  BookOpenCheck,
  Building2,
  FileText,
  Globe,
  Kanban,
  Lightbulb,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { TOPICS_BY_ID } from '../../data/topics';
import type { TopicId, TopicMeta } from '../../types/domain';

export function TopicIcon({
  iconName,
  className = 'w-4 h-4',
}: {
  iconName: TopicMeta['iconName'];
  className?: string;
}) {
  switch (iconName) {
    case 'Kanban':
      return <Kanban className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'Scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'FileText':
      return <FileText className={className} aria-hidden="true" />;
    case 'Lightbulb':
      return <Lightbulb className={className} aria-hidden="true" />;
    case 'Globe':
      return <Globe className={className} aria-hidden="true" />;
    default:
      return <BookOpenCheck className={className} aria-hidden="true" />;
  }
}

export function TopicBadge({
  topicId,
  compact = false,
}: {
  topicId: TopicId;
  compact?: boolean;
}) {
  const topic = TOPICS_BY_ID[topicId];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${topic.badgeClasses}`}
    >
      <TopicIcon iconName={topic.iconName} className="h-3.5 w-3.5 shrink-0" />
      <span>{compact ? topic.shortTitle : topic.title}</span>
    </span>
  );
}
