import {
  Calendar,
  Users,
  MapPin,
  Clock,
  Target,
  Compass,
  ShieldCheck,
  Shield,
  Globe,
  Award,
  Zap,
  Heart,
  HeartHandshake,
  Sparkles,
  Brain,
  Coins,
  Mic2,
  Sun,
  MessageSquare,
  Activity,
  Briefcase,
  Crown,
  GitMerge,
  Move,
  Building2,
  BookOpen,
  RotateCcw,
  TrendingUp,
  Layers,
  CheckCircle2
} from 'lucide-react';

export const LUCIDE_ICON_LIBRARY = [
  { key: 'Sparkles', label: 'Sparkles', Icon: Sparkles },
  { key: 'Brain', label: 'Brain / Mental', Icon: Brain },
  { key: 'Heart', label: 'Heart / Emotional', Icon: Heart },
  { key: 'HeartHandshake', label: 'Relationships', Icon: HeartHandshake },
  { key: 'Users', label: 'Team / Cohort', Icon: Users },
  { key: 'Activity', label: 'Vitality / Pulse', Icon: Activity },
  { key: 'Coins', label: 'Financial / Wealth', Icon: Coins },
  { key: 'Crown', label: 'Leadership', Icon: Crown },
  { key: 'ShieldCheck', label: 'Shield Check', Icon: ShieldCheck },
  { key: 'Shield', label: 'Resilience', Icon: Shield },
  { key: 'Target', label: 'Focus / Target', Icon: Target },
  { key: 'Compass', label: 'Purpose / Compass', Icon: Compass },
  { key: 'Zap', label: 'Energy / Impact', Icon: Zap },
  { key: 'TrendingUp', label: 'Growth / ROI', Icon: TrendingUp },
  { key: 'Award', label: 'Award / Mastery', Icon: Award },
  { key: 'Calendar', label: 'Calendar', Icon: Calendar },
  { key: 'Clock', label: 'Duration / Clock', Icon: Clock },
  { key: 'MapPin', label: 'Location Pin', Icon: MapPin },
  { key: 'Globe', label: 'Global', Icon: Globe },
  { key: 'Building2', label: 'Enterprise', Icon: Building2 },
  { key: 'Briefcase', label: 'Executive Career', Icon: Briefcase },
  { key: 'Mic2', label: 'Keynote Mic', Icon: Mic2 },
  { key: 'MessageSquare', label: 'Communication', Icon: MessageSquare },
  { key: 'Sun', label: 'Renewal / Sun', Icon: Sun },
  { key: 'BookOpen', label: 'Book / Learning', Icon: BookOpen },
  { key: 'GitMerge', label: 'Adaptability', Icon: GitMerge },
  { key: 'Move', label: 'Flexibility', Icon: Move },
  { key: 'RotateCcw', label: 'Support / Reset', Icon: RotateCcw },
  { key: 'Layers', label: 'Framework', Icon: Layers },
  { key: 'CheckCircle2', label: 'Verified', Icon: CheckCircle2 }
];

export const LUCIDE_ICON_MAP = Object.fromEntries(
  LUCIDE_ICON_LIBRARY.map((entry) => [entry.key, entry.Icon])
);

export function getLucideIcon(iconKey, FallbackIcon = Sparkles) {
  return (iconKey && LUCIDE_ICON_MAP[iconKey]) || FallbackIcon;
}
