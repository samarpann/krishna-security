"use client";

import {
  Building2,
  CalendarCheck,
  Factory,
  Radio,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";

const ICON_MAP = {
  ShieldCheck,
  Factory,
  Building2,
  CalendarCheck,
  UserCheck,
  ShieldAlert,
  Sparkles,
  Users,
  Radio,
};

export function ServiceIcon({
  name,
  className = "w-7 h-7",
}: {
  name: string;
  className?: string;
}) {
  const Icon =
    ICON_MAP[name as keyof typeof ICON_MAP] ?? ShieldCheck;
  return <Icon className={className} />;
}
