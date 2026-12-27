const line = { stroke: '#22272f', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** The T-shirt the character wears: white by day, black at night. */
export const Shirt = ({ black }: { black: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M8.5 3L2.5 6L4.4 11L7 10.2V21H17V10.2L19.6 11L21.5 6L15.5 3C14.6 5.6 9.4 5.6 8.5 3Z" fill={black ? '#22272f' : '#fff'} {...line} />
  </svg>
);

export const Question = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M8 8.6C8 3.6 16.4 3.8 16.2 8.8C16 12 12 11.8 12 15.4" {...line} strokeWidth={2.8} />
    <circle cx="12" cy="20" r="1.8" fill="#22272f" />
  </svg>
);

export const Speaker = ({ off }: { off: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M3 9.2H7L12.2 4.8V19.2L7 14.8H3Z" fill="#22272f" {...line} />
    {off ? <path d="M16 9.5L21 14.5M21 9.5L16 14.5" {...line} strokeWidth={2.2} /> : <path d="M15.6 9A4.3 4.3 0 0 1 15.6 15M18.2 6.4A8 8 0 0 1 18.2 17.6" {...line} strokeWidth={2.2} />}
  </svg>
);
