interface FeedbackBannerProps {
  feedback: string | null;
  error: string | null;
}

export function FeedbackBanner({ feedback, error }: FeedbackBannerProps) {
  if (!feedback && !error) {
    return null;
  }

  return (
    <>
      {feedback && <span className="badge success">{feedback}</span>}
      {error && <span className="badge error">{error}</span>}
    </>
  );
}
