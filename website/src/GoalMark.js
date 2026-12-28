import React from 'react';

const marks = {
  'amazon-sde-2': <>
    <path fill="#192538" d="M18.4 17.7c-1.6 1.6-3.1 2.2-5 2.2-3 0-4.9-1.8-4.9-4.8 0-4 3.1-5.7 9.2-6V8c0-1.6-.7-2.5-2.3-2.5-1.5 0-2.4.8-2.7 2.2l-3.8-.4C9.4 4 12 2.5 15.8 2.5c4 0 6.1 1.8 6.1 5.6v6.6c0 1.2.5 2 1.3 2.9l-3 2.5-1.8-2.4ZM17.7 12c-3.2 0-5 1-5 3 0 1.3.7 2 1.9 2 1.8 0 3.1-1.8 3.1-4Z" fillRule="evenodd"/>
    <path fill="#ee9100" d="M2 21q12 7.5 24 1.6c1-.5 1.6.5.8 1.2Q15 33 2 22q-1-.9 0-1Zm21.5-.4q3.2-1.9 6.6-.6.4 3.5-2.5 6.3l.6-4.8Z"/>
  </>,
  'google-sde-2': <g transform="translate(4 4)">
    <path fill="#4285f4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.2-2.1 3.5-5.1 3.5-9Z"/>
    <path fill="#34a853" d="M12 24c3.2 0 5.9-1 8-2.7l-3.9-3a7.2 7.2 0 0 1-10.9-4H1.1v3A12 12 0 0 0 12 24Z"/>
    <path fill="#fbbc05" d="M5.2 14.3a7.5 7.5 0 0 1 0-4.6v-3H1.1a12 12 0 0 0 0 10.6Z"/>
    <path fill="#ea4335" d="M12 4.7c1.9 0 3.6.7 4.9 1.9l3.5-3.4A12 12 0 0 0 1.1 6.7l4.1 3a7.2 7.2 0 0 1 6.8-5Z"/>
  </g>,
  'ai-engineer': <>
    {[0,60,120].map(angle => <ellipse key={angle} cx="16" cy="16" rx="14" ry="5.8" transform={`rotate(${angle} 16 16)`}/>)}
    <circle cx="16" cy="16" r="1.6" fill="currentColor"/>
  </>,
  'backend-engineering': <>
    <rect x="4" y="5" width="24" height="9" rx="2.5"/>
    <rect x="4" y="18" width="24" height="9" rx="2.5"/>
    <path d="M9 9.5h.2M9 22.5h.2M19 9.5h4M19 22.5h4"/>
  </>,
  'system-design': <path d="m16 3 13 7-13 7L3 10Zm-13 13 13 7 13-7M3 22l13 7 13-7"/>,
  'sales-marketing': <path d="M4 26h24M6 20l8-8 5 5L28 6m-8 0h8v8M8 26v-2m7 2v-7m7 7v-5"/>,
};

export function GoalMark({slug}) {
  return <span className="goalMark" data-mark={slug} aria-hidden="true">
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none"
      stroke={slug.endsWith('sde-2') ? 'none' : 'currentColor'} strokeWidth="1.9"
      strokeLinecap="round" strokeLinejoin="round">{marks[slug]}</svg>
  </span>;
}

export function GoalStats({goal}) {
  const count = goal.stages.reduce((total, stage) => total + stage.lessons.length, 0);
  return <span className="goalStats">
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      <path d="M2 4q5-1 10 2 5-3 10-2v15q-5-1-10 2-5-3-10-2ZM12 6v15"/>
    </svg>
    {goal.stages.length} stages <span aria-hidden="true">·</span> {count} lessons
  </span>;
}
