"use client";

export default function SplitHeading({
  text,
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag data-reveal className={className}>
      {text}
    </Tag>
  );
}
