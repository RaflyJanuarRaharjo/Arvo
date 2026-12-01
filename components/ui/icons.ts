import { CircleCheck, Clock, FileText, Hash, MessageCircle, Package, Zap } from "lucide-react";

export const icons = {
  file: FileText,
  clock: Clock,
  check: CircleCheck,
  hash: Hash,
  message: MessageCircle,
  package: Package,
  zap: Zap,
} as const;

export type IconKey = keyof typeof icons;
