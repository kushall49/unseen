async function checkPerspective(text: string): Promise<number> {
  const res = await fetch(
    `https://commentanalyzer.googleapis.com/v1alpha1/comments:analyze?key=${process.env.PERSPECTIVE_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        comment: { text },
        requestedAttributes: {
          TOXICITY: {},
          SEVERE_TOXICITY: {},
          IDENTITY_ATTACK: {}
        }
      })
    }
  );
  const data = await res.json();
  const toxicity = data.attributeScores?.TOXICITY?.summaryScore?.value ?? 0;
  const severe   = data.attributeScores?.SEVERE_TOXICITY?.summaryScore?.value ?? 0;
  return Math.max(toxicity, severe);
}

export { checkPerspective };
