import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <Reveal>
        <span
          className={
            align === "center" ? "eyebrow-centered" : "eyebrow"
          }
        >
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={cn(
            "mt-5 font-display text-3xl leading-[1.15] font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem]",
            dark ? "text-cream-50" : "text-espresso-900"
          )}
        >
          {title}{" "}
          {accent && (
            <em
              className={cn(
                "font-normal italic",
                dark ? "text-caramel-300" : "text-caramel-500"
              )}
            >
              {accent}
            </em>
          )}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "mt-5 text-[0.98rem] leading-relaxed",
              dark ? "text-cream-200/70" : "text-creamtext"
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}