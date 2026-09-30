import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  titleId: string;
  trailing?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  titleId,
  trailing,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <p className="meta-line">{eyebrow}</p>
        <h2 id={titleId}>{title}</h2>
      </div>
      {trailing ? (
        <div className="section-heading-trailing">{trailing}</div>
      ) : null}
    </div>
  );
}
