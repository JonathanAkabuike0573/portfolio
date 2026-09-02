export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div>
      <p className="text-sm font-semibold tracking-widest text-accent">
        {eyebrow}
      </p>
      {title && (
        <>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
          <div className="mt-4 h-1 w-14 rounded-full bg-accent-strong" />
        </>
      )}
      {description && (
        <p className="mt-4 max-w-[600px] text-gray">{description}</p>
      )}
    </div>
  );
}
