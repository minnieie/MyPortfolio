type Step = { title: string; description: string; image: string };

export default function ProcessStory({ steps }: { steps: Step[] }) {
  return (
    <div className="process-list">
      {steps.map((step, index) => (
        <article
          className="process-step process-reveal"
          key={step.title}
        >
          <div className="step-copy">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
          <img src={step.image} alt={step.title} loading={index === 0 ? "eager" : "lazy"}/>
        </article>
      ))}
    </div>
  );
}
