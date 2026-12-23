import Icon from "../ui/Icon";
import Editable from "../ui/Editable";
import Button from "../ui/Button";

export default function AwardCard({ award }) {
  return (
    <article className="accent-card relative h-full overflow-hidden rounded-2xl border border-peri-200/80 bg-surface p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-peri-300 hover:shadow-lift">
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-peri-100/80 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative">
        <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-peri-100 to-peri-200 text-brand ring-1 ring-inset ring-peri-300/60">
          <Icon name="Trophy" className="h-6 w-6" />
        </span>
        <h3 className="text-2xl font-semibold">{award.title}</h3>
        <p className="mt-1 font-medium text-brand-dark">{award.event}</p>
        <p className="mt-3 text-sm">
          Awarded for the{" "}
          <span className="font-semibold text-ink">{award.project}</span>
        </p>
        <p className="mt-1 text-sm">
          <Editable value={award.date} />
        </p>
        {award.description && (
          <p className="mt-3 text-sm leading-relaxed">{award.description}</p>
        )}
        <div className="mt-5">
          <Button href={award.link} external variant="soft" size="sm">
            View achievement
          </Button>
        </div>
      </div>
    </article>
  );
}
