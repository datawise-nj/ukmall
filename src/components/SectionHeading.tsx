import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
};

export default function SectionHeading({ eyebrow, title, text, align = "left", tone = "light", as = "h2" }: Props) {
  const Tag = as;
  const center = align === "center";
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className={`eyebrow ${center ? "justify-center" : ""} ${tone === "dark" ? "text-gold-300" : ""}`}>
        {eyebrow}
      </span>
      <Tag
        className={`display mt-5 text-4xl sm:text-5xl lg:text-[3.6rem] ${
          tone === "dark" ? "text-white" : "text-ink-950"
        }`}
      >
        {title}
      </Tag>
      {text && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg ${tone === "dark" ? "text-white/70" : "text-ink-600"}`}>
          {text}
        </p>
      )}
    </Reveal>
  );
}
