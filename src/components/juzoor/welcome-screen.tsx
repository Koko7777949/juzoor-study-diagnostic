"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Sprout,
  ChevronLeft,
  KeyRound,
  ShieldCheck,
  EyeOff,
  GraduationCap,
  Heart,
  Users,
  Check,
  ListChecks,
  Lightbulb,
  Scale,
  CalendarDays,
} from "lucide-react";
import { useJuzoor } from "@/lib/store";
import { loadMessages } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function WelcomeScreen() {
  const messages = React.useMemo(() => loadMessages(), []);
  const consent = useJuzoor((s) => s.consent);
  const participantCode = useJuzoor((s) => s.participantCode);
  const domain = useJuzoor((s) => s.domain);
  const setConsent = useJuzoor((s) => s.setConsent);
  const setDomain = useJuzoor((s) => s.setDomain);
  const generateParticipantCode = useJuzoor((s) => s.generateParticipantCode);
  const init = useJuzoor((s) => s.init);
  const go = useJuzoor((s) => s.go);

  const [codeInput, setCodeInput] = React.useState("");

  const handleConsentYes = () => {
    setConsent(true);
    generateParticipantCode();
  };

  const handleStart = () => {
    init(domain);
    go("symptom");
  };

  return (
    <div className="max-w-md mx-auto px-4 pt-6 pb-12 flex flex-col gap-6">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center text-center pt-4 bg-app-gradient-hero rounded-3xl pb-6"
      >
        <motion.div
          initial={{ scale: 0.8, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
          className="size-24 rounded-full bg-app-accent/30 flex items-center justify-center mb-4 shadow-sm"
        >
          <Sprout className="size-12 text-app-primary" aria-hidden="true" />
        </motion.div>
        <h1 className="text-5xl font-bold text-app-primary font-cairo">جذور</h1>
        <p className="text-lg text-app-text mt-3 leading-relaxed">
          حلّل مشكلتك خطوة بخطوة
        </p>
      </motion.div>

      {/* Intro paragraph */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="text-sm text-app-secondary text-center leading-relaxed px-2"
      >
        {messages.welcome_intro}
      </motion.p>

      {/* How it works — 4-step preview */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.18 }}
        className="bg-card-gradient border border-border rounded-2xl p-4 flex flex-col gap-3 shadow-card-soft"
        aria-label="إزاي بيشتغل التطبيق"
      >
        <h2 className="text-sm font-bold text-app-text flex items-center gap-1.5">
          <ListChecks className="size-4 text-app-primary" aria-hidden="true" />
          الرحلة في 4 خطوات
        </h2>
        <ol className="flex flex-col gap-2.5">
          <StepRow
            num={1}
            icon={<Lightbulb className="size-4" aria-hidden="true" />}
            title="اختار المشكلة"
            desc="من قائمة الأعراض الظاهرة"
          />
          <StepRow
            num={2}
            icon={<ListChecks className="size-4" aria-hidden="true" />}
            title="جاوب الأسئلة"
            desc="حتى 10 أسئلة سريعة بأختيارات جاهزة"
          />
          <StepRow
            num={3}
            icon={<Scale className="size-4" aria-hidden="true" />}
            title="قارن الحلول"
            desc="أسباب مرتبة وحلول بمقارنة واضحة"
          />
          <StepRow
            num={4}
            icon={<CalendarDays className="size-4" aria-hidden="true" />}
            title="ابدأ خطة 7 أيام"
            desc="خطوات صغيرة قابلة للتنفيذ"
          />
        </ol>
      </motion.div>

      <Separator />

      {/* Domain selector */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.12 }}
        className="flex flex-col gap-3"
        aria-labelledby="domain-heading"
      >
        <h2 id="domain-heading" className="text-base font-semibold text-app-text">
          {messages.domain_question}
        </h2>
        <p className="text-xs text-app-secondary -mt-1">{messages.domain_hint}</p>

        <div className="grid grid-cols-1 gap-2.5">
          <DomainCard
            selected={domain === "study"}
            onClick={() => setDomain("study")}
            icon={<GraduationCap className="size-5" aria-hidden="true" />}
            label={messages.domain_study_label}
            description={messages.domain_study_desc}
          />
          <DomainCard
            selected={domain === "personal"}
            onClick={() => setDomain("personal")}
            icon={<Heart className="size-5" aria-hidden="true" />}
            label={messages.domain_personal_label}
            description={messages.domain_personal_desc}
          />
          <DomainCard
            selected={domain === "project"}
            onClick={() => setDomain("project")}
            icon={<Users className="size-5" aria-hidden="true" />}
            label={messages.domain_project_label}
            description={messages.domain_project_desc}
          />
        </div>
      </motion.section>

      <Separator />

      {/* Consent section */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.15 }}
        className="flex flex-col gap-4"
        aria-labelledby="consent-heading"
      >
        <h2 id="consent-heading" className="text-base font-semibold text-app-text flex items-center gap-2">
          <ShieldCheck className="size-5 text-app-primary" aria-hidden="true" />
          الموافقة على البيانات
        </h2>
        <p className="text-sm text-app-secondary leading-relaxed bg-app-muted rounded-xl p-4">
          {messages.consent_text}
        </p>

        {consent === null ? (
          <div className="flex flex-col gap-3">
            <Button
              type="button"
              className="touch-target h-12 text-base bg-app-primary text-white hover:bg-app-primary/90"
              onClick={handleConsentYes}
            >
              {messages.consent_yes}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="touch-target h-12 text-base border-app-primary/30 text-app-primary hover:bg-app-primary/5"
              onClick={() => setConsent(false)}
            >
              <EyeOff className="size-4" aria-hidden="true" />
              {messages.consent_no}
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div
              className={`text-sm font-medium flex items-center gap-2 ${
                consent ? "text-app-success" : "text-app-secondary"
              }`}
              role="status"
            >
              <span
                className={`size-2.5 rounded-full ${
                  consent ? "bg-app-success" : "bg-app-secondary/60"
                }`}
                aria-hidden="true"
              />
              {consent ? "وافقت على المشاركة ببيانات مجهولة" : "هتكمّل بدون مشاركة بيانات"}
            </div>

            {consent && (
              <div className="flex flex-col gap-2">
                <Label htmlFor="participant-code" className="text-sm text-app-secondary">
                  <KeyRound className="size-4" aria-hidden="true" />
                  كود المشاركة (اختياري)
                </Label>
                <Input
                  id="participant-code"
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  placeholder="JZ-XXXXXX"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  className="touch-target h-11"
                  aria-describedby="participant-code-hint"
                />
                {participantCode && (
                  <p id="participant-code-hint" className="text-xs text-app-secondary">
                    كودك الحالي: <span className="font-mono font-bold text-app-primary">{participantCode}</span> — احتفظ بيه لو حبيت ترجع.
                  </p>
                )}
              </div>
            )}

            <Button
              type="button"
              className="touch-target h-12 text-base bg-app-primary text-white hover:bg-app-primary/90 mt-2"
              onClick={handleStart}
            >
              {messages.start_btn}
              <ChevronLeft className="size-5" aria-hidden="true" />
            </Button>
          </div>
        )}
      </motion.section>

      <p className="text-xs text-app-secondary text-center mt-2 leading-relaxed">
        التطبيق مش تشخيص ولا بديل عن شخص مختص. لو حسّيت إن المشكلة أكبر، اتكلم مع حد تثق فيه.
      </p>
    </div>
  );
}

function DomainCard({
  selected,
  onClick,
  icon,
  label,
  description,
}: {
  selected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  description: string;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      aria-pressed={selected}
      className={cn(
        "touch-target text-start rounded-2xl border-2 p-4 flex items-start gap-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-app-primary/40",
        selected
          ? "border-app-primary bg-app-primary/5 shadow-sm"
          : "border-border bg-card hover:border-app-primary/40 hover:bg-app-primary/3",
      )}
    >
      <span
        className={cn(
          "shrink-0 size-10 rounded-full flex items-center justify-center transition-colors",
          selected ? "bg-app-primary text-white" : "bg-app-muted text-app-primary",
        )}
        aria-hidden="true"
      >
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className={cn("text-base font-bold leading-snug", selected ? "text-app-primary" : "text-app-text")}>
          {label}
        </p>
        <p className="text-xs text-app-secondary leading-relaxed mt-0.5">{description}</p>
      </div>
      {selected && (
        <motion.span
          layoutId="domain-check"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="shrink-0 size-6 rounded-full bg-app-primary text-white flex items-center justify-center"
          aria-hidden="true"
        >
          <Check className="size-4" aria-hidden="true" />
        </motion.span>
      )}
    </motion.button>
  );
}

function StepRow({
  num,
  icon,
  title,
  desc,
}: {
  num: number;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, delay: 0.2 + num * 0.06 }}
      className="flex items-center gap-3"
    >
      <span className="shrink-0 flex items-center gap-2">
        <span className="size-6 rounded-full bg-app-primary text-white flex items-center justify-center text-xs font-bold tabular-nums">
          {num}
        </span>
        <span className="size-7 rounded-lg bg-app-primary/10 text-app-primary flex items-center justify-center">
          {icon}
        </span>
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-app-text leading-snug">{title}</p>
        <p className="text-xs text-app-secondary leading-relaxed mt-0.5">{desc}</p>
      </div>
    </motion.li>
  );
}
