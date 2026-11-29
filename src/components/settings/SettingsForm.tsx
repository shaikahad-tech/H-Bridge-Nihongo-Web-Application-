"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertTriangle, BookOpen, CalendarDays, Check, ChevronDown, ChevronRight, Palette } from "lucide-react";
import { saveSettings } from "@/lib/actions/settings";
import { ThemePreference } from "@/components/shell/ThemeToggle";
import { cn } from "@/lib/cn";

export interface SettingsValues {
  displayName: string;
  dailyGoalMinutes: number;
  preferredStudyTime: string;
  furiganaByDefault: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  fontScale: number;
  currentLevel: string;
  targetLevel: string;
}

const LEVELS = ["N5", "N4", "N3", "N2", "N1"];
const SECTIONS = {
  study: { title: "Study", description: "Your routine and JLPT goals", icon: CalendarDays },
  reading: { title: "Reading", description: "Kana readings in lessons", icon: BookOpen },
  accessibility: { title: "Appearance", description: "Theme, text size and accessibility", icon: Palette },
};

type Category = keyof typeof SECTIONS;
const formValues = (form: HTMLFormElement) => new URLSearchParams(Array.from(new FormData(form), ([name, value]) => [name, String(value)]));

const CONTROL = "min-h-11 w-full min-w-0 rounded-xl border border-border bg-surface-1 px-3 text-[length:var(--text-sm)] text-foreground hover:border-border-strong";

export function SettingsForm({ initial }: { initial: SettingsValues }) {
  const [category, setCategory] = useState<Category>("study");
  const [pending, setPending] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const saved = useRef<URLSearchParams | null>(null);

  useEffect(() => {
    if (form.current) saved.current = formValues(form.current);
  }, []);

  function discard() {
    if (!saved.current || !form.current) return;
    for (const field of Array.from(form.current.elements)) {
      if (field instanceof HTMLInputElement && field.type === "checkbox") {
        field.checked = saved.current.has(field.name);
      } else if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) {
        field.value = saved.current.get(field.name) ?? "";
      }
    }
    setDirty(false);
    setStatus(null);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !dirty) return;
    const target = event.currentTarget;
    const invalid = target.querySelector<HTMLInputElement>("input:invalid, select:invalid");
    if (invalid) {
      const section = invalid.closest<HTMLElement>("[data-category]");
      if (section?.dataset.category) setCategory(section.dataset.category as Category);
      requestAnimationFrame(() => {
        invalid.focus();
        invalid.reportValidity();
      });
      return;
    }
    const values = new FormData(target);
    const snapshot = formValues(target);
    setStatus(null);
    setPending(true);
    try {
      const result = await saveSettings(values);
      if (result.ok) {
        saved.current = snapshot;
        setDirty(false);
        setStatus({ ok: true, message: "Settings saved." });
      } else {
        setStatus({ ok: false, message: result.error });
      }
    } catch {
      setStatus({ ok: false, message: "Couldn’t save your settings. Please try again." });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-7">
      <nav aria-label="Settings categories" className="grid grid-cols-3 gap-1 rounded-2xl bg-surface-1 p-1.5 lg:sticky lg:top-20 lg:grid-cols-1">
        {(Object.entries(SECTIONS) as [Category, typeof SECTIONS[Category]][]).map(([id, { title, icon: Icon }]) => (
          <button key={id} type="button" onClick={() => setCategory(id)}
            aria-pressed={category === id} aria-controls={`settings-${id}`}
            className={cn("flex min-h-11 items-center justify-center gap-2 rounded-xl px-1.5 text-center text-xs font-medium motion-safe:transition-colors sm:px-3 sm:text-sm lg:justify-start lg:text-left",
              category === id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:bg-card hover:text-foreground")}>
            <Icon size={17} aria-hidden="true" className="hidden shrink-0 sm:block" />
            <span>{title}</span>
            <ChevronRight size={14} aria-hidden="true" className="ml-auto hidden lg:block" />
          </button>
        ))}
      </nav>

      <form ref={form} noValidate onSubmit={submit} onChange={event => {
        setDirty(formValues(event.currentTarget).toString() !== saved.current?.toString());
        setStatus(null);
      }} aria-busy={pending} className="min-w-0 space-y-3">
        <fieldset disabled={pending} className="min-w-0 space-y-4">
          <legend className="sr-only">Learner preferences</legend>
          <Section id="study" active={category === "study"}>
            <Field label="Display name" id="displayName">
              <input id="displayName" name="displayName" defaultValue={initial.displayName} maxLength={60} required className={CONTROL} />
            </Field>
            <Field label="Daily study goal" id="dailyGoalMinutes">
              <div className="relative max-w-64">
                <input type="number" id="dailyGoalMinutes" name="dailyGoalMinutes" min={5} max={240} step={5}
                  defaultValue={initial.dailyGoalMinutes} aria-describedby="study-goal-unit" required
                  className={cn(CONTROL, "pr-28")} />
                <span id="study-goal-unit" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  min per day
                </span>
              </div>
            </Field>
            <Field label="Preferred study time" id="preferredStudyTime">
              <Select name="preferredStudyTime" value={initial.preferredStudyTime}>
                <option value="">No preference</option>
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
                <option value="evening">Evening</option>
                <option value="night">Night</option>
              </Select>
            </Field>
            <div className="bg-surface-1 px-4 py-2.5 text-xs font-semibold text-muted-foreground sm:px-5">JLPT goals</div>
            <Field label="Current level" id="currentLevel">
              <Select name="currentLevel" value={initial.currentLevel}>
                {LEVELS.map(level => <option key={level}>{level}</option>)}
              </Select>
            </Field>
            <Field label="Target level" id="targetLevel">
              <Select name="targetLevel" value={initial.targetLevel}>
                {LEVELS.map(level => <option key={level}>{level}</option>)}
              </Select>
            </Field>
          </Section>

          <Section id="reading" active={category === "reading"}>
            <Toggle name="furiganaByDefault" label="Show furigana by default" detail="Show kana readings above kanji in supported lessons." checked={initial.furiganaByDefault} />
          </Section>

          <Section id="accessibility" active={category === "accessibility"}>
            <ThemePreference />
            <Field label="Text size" id="fontScale">
              <Select name="fontScale" value={String(initial.fontScale)}>
                <option value="0.9">Small · 90%</option>
                <option value="1">Default · 100%</option>
                <option value="1.15">Large · 115%</option>
                <option value="1.3">Largest · 130%</option>
              </Select>
            </Field>
            <Toggle name="reducedMotion" label="Reduce motion" detail="Limit interface animations." checked={initial.reducedMotion} />
            <Toggle name="highContrast" label="High contrast" detail="Increase contrast for text and borders." checked={initial.highContrast} />
          </Section>
        </fieldset>

        {(dirty || pending || status) && <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-surface-1 px-4 py-2">
          <div role={status?.ok === false ? "alert" : "status"} className={cn("text-sm", status?.ok === false ? "text-danger" : "text-muted-foreground")}>
            {status ? <span className="inline-flex items-center gap-1.5">
              {status.ok ? <Check size={16} aria-hidden="true" /> : <AlertTriangle size={16} aria-hidden="true" />}
              {status.message}
            </span> : "Unsaved changes"}
          </div>
          {dirty && <div className="ml-auto flex items-center gap-2">
            <button type="button" disabled={pending} onClick={discard} className="min-h-10 rounded-full px-3 text-sm font-medium text-muted-foreground hover:bg-card disabled:opacity-60">Discard</button>
            <button type="submit" disabled={pending} className="min-h-10 rounded-full bg-accent px-4 text-sm font-semibold text-accent-foreground hover:bg-accent-hover disabled:opacity-60">
              {pending ? "Saving…" : "Save changes"}
            </button>
          </div>}
        </div>}
      </form>
    </div>
  );
}

function Section({ id, active, children }: { id: Category; active: boolean; children: ReactNode }) {
  const heading = `settings-${id}`;
  const { title, description, icon: Icon } = SECTIONS[id];
  return (
    <section id={heading} hidden={!active} data-category={id} aria-labelledby={`${heading}-title`}
      className="overflow-hidden rounded-[20px] border border-border bg-card">
      <header className="flex items-center gap-3 bg-surface-1 px-4 py-5 sm:px-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-border bg-card">
          <Icon size={19} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 id={`${heading}-title`} className="text-xl font-semibold">{title}</h2>
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>
      </header>
      <div className="divide-y divide-border border-t border-border">{children}</div>
    </section>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: ReactNode }) {
  return (
    <div className="grid items-center gap-2 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] sm:gap-4 sm:px-5">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {children}
    </div>
  );
}

function Select({ name, value, children }: { name: string; value: string; children: ReactNode }) {
  return (
    <div className="relative w-full sm:max-w-64">
      <select id={name} name={name} defaultValue={value} className={cn(CONTROL, "appearance-none pr-9")}>
        {children}
      </select>
      <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

function Toggle({ name, label, detail, checked }: { name: string; label: string; detail: string; checked: boolean }) {
  return (
    <label className="flex min-h-16 cursor-pointer items-center justify-between gap-4 px-4 py-3 hover:bg-surface-1 sm:px-5">
      <span>
        <span id={`${name}-label`} className="block text-sm font-medium">{label}</span>
        <span id={`${name}-help`} className="mt-0.5 block text-xs text-muted-foreground">{detail}</span>
      </span>
      <span className="relative shrink-0">
        <input type="checkbox" role="switch" name={name} defaultChecked={checked}
          aria-labelledby={`${name}-label`} aria-describedby={`${name}-help`} className="peer sr-only" />
        <span aria-hidden="true" className="block h-6 w-11 rounded-full border border-border-strong bg-surface-2 transition-colors peer-checked:border-foreground peer-checked:bg-foreground peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring motion-reduce:transition-none" />
        <span aria-hidden="true" className="pointer-events-none absolute left-1 top-1 size-4 rounded-full border border-border-strong bg-card shadow-sm transition-transform peer-checked:translate-x-5 peer-checked:border-transparent peer-checked:bg-background motion-reduce:transition-none" />
      </span>
    </label>
  );
}
