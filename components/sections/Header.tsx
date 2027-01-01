import { ButtonLink } from '@/components/ui/Button';
import { profile, sections } from '@/lib/data';

export function Header() {
  return (
    <header className="shell pt-6">
      <nav aria-label="Sections" className="flex flex-wrap gap-x-7">
        {sections.map((s) => (
          <a key={s.href} href={s.href} className="link-line py-2.5">{s.label}</a>
        ))}
      </nav>
      <h1 className="mt-20 mb-10 -ml-[0.04em] text-[clamp(56px,12.4vw,162px)] leading-[0.95] font-semibold tracking-[-0.055em]">{profile.name}</h1>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div className="max-w-[460px]">
          <p className="text-[22px] font-medium">{profile.role}</p>
          <p className="mt-1 text-xl text-muted">{profile.tagline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          {profile.links.map((l) => (
            <a key={l.label} href={l.href} className="link-line py-2.5 font-medium">{l.label}</a>
          ))}
          <ButtonLink href={profile.resume.href} download={profile.resume.fileName}>Download resume</ButtonLink>
        </div>
      </div>
    </header>
  );
}
