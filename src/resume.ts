import { z } from "astro/zod";

const text = z.string().trim().min(1);
const link = z.url({ protocol: /^(https|mailto)$/ });
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Write months as YYYY-MM");
const color = z.string().regex(/^#[0-9a-f]{6}$/i, "Write colors as #rrggbb");
const locale = text.refine((tag) => {
  try {
    return Intl.getCanonicalLocales(tag).length > 0;
  } catch {
    return false;
  }
}, "Write a language tag such as en-US");

const line = z.union([text, z.array(z.union([z.string().min(1), z.object({ text, href: link })])).min(1)]);
const heading = z.object({ code: z.string().regex(/^[A-Z]{2}$/, "Write codes as two capitals"), title: text });

const role = z
  .object({
    employer: text,
    href: link.optional(),
    title: text,
    start: month,
    end: month.optional(),
    location: text,
    points: z.array(line).min(1),
  })
  .refine((r) => !r.end || r.end >= r.start, { path: ["end"], message: "A role cannot end before it starts" });

export const resumeSchema = z.object({
  site: z.object({ url: z.url({ protocol: /^https$/ }), lang: locale, title: text, description: text }),
  theme: z.object({ ground: color, frame: color, block: color, accent: color, text: color, dim: color }),
  name: text,
  recent: heading.extend({ points: z.array(line).min(1) }),
  experience: heading.extend({
    present: text,
    roles: z
      .array(role)
      .min(1)
      .refine((roles) => roles.every((r, i) => i === 0 || r.start <= roles[i - 1].start), "List roles newest first"),
    previous: z.object({
      label: text,
      logos: z.array(z.object({ file: text, name: text, height: z.number().positive(), href: link.optional() })).min(1),
    }),
  }),
  skills: heading.extend({
    outOf: text,
    items: z.array(z.object({ label: text, level: z.int().min(0).max(10) })).min(1),
  }),
  contact: z.object({ label: text, items: z.array(z.object({ label: text, text, href: link })).min(1) }),
  education: heading.extend({ items: z.array(z.object({ degree: text, school: text })).min(1) }),
});

export type Resume = z.infer<typeof resumeSchema>;
export type Role = Resume["experience"]["roles"][number];
export type Line = z.infer<typeof line>;

export function defineResume(config: z.input<typeof resumeSchema>): Resume {
  const parsed = resumeSchema.safeParse(config);
  if (!parsed.success) throw new Error(`resume.config.ts is not valid.\n${z.prettifyError(parsed.error)}`);
  return parsed.data;
}

export function formatMonth(value: string, lang: string) {
  return new Date(`${value}-01T00:00:00Z`).toLocaleDateString(lang, { month: "short", year: "numeric", timeZone: "UTC" });
}

/** Letters in a name, with the wide M and W counted as one and a half. */
export function letterCount(name: string) {
  return name.length + (name.match(/[mw]/gi)?.length ?? 0) / 2;
}

export function sectionCode(code: string, count: number) {
  return `${code}-${String(count).padStart(2, "0")}`;
}
