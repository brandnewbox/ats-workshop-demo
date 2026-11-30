export default function QuestionStrip({ questions, current, responses, flags, onGo }) {
  return (
    <nav className="question-strip" aria-label="Questions">
      <ol>
        {questions.map((q) => {
          const answered = responses[q.id] !== undefined;
          const flagged = Boolean(flags[q.id]);
          return (
            <li key={q.id}>
              <button
                type="button"
                className={`strip-btn${q.number === current ? ' strip-current' : ''}${answered ? ' strip-answered' : ''}`}
                aria-current={q.number === current ? 'step' : undefined}
                onClick={() => onGo(q.number)}
              >
                {q.number}
                {answered && (
                  <>
                    <img src="/icons/answered.svg" alt="" width="12" height="12" />
                    <span className="visually-hidden">answered</span>
                  </>
                )}
                {flagged && (
                  <>
                    <img src="/icons/flagged.svg" alt="" width="12" height="12" />
                    <span className="visually-hidden">flagged</span>
                  </>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
