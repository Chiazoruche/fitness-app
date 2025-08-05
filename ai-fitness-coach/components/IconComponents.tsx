import React from 'react';

interface IconProps {
  className?: string;
}

export const SendIcon = ({ className }: IconProps): React.ReactNode => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
  </svg>
);

export const UserIcon = ({ className }: IconProps): React.ReactNode => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
      clipRule="evenodd"
    />
  </svg>
);

export const BotIcon = ({ className }: IconProps): React.ReactNode => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.03 1.125 0 1.131.094 1.976 1.057 1.976 2.192V7.5M8.25 7.5h7.5m-7.5 0l-1.093 1.093c-.026.026-.05.054-.07.084l-1.54 1.542a.75.75 0 000 1.06l2.062 2.062a.75.75 0 001.06 0l1.542-1.542a2.473 2.473 0 01.084-.07L8.25 7.5z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 7.5V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.125 0c-1.131.094-1.976 1.057-1.976 2.192V7.5m7.5 0l1.093 1.093c.026.026.05.054.07.084l1.54 1.542a.75.75 0 010 1.06l-2.062 2.062a.75.75 0 01-1.06 0l-1.542-1.542a2.473 2.473 0 00-.084-.07L15.75 7.5z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 13.5l6.75-6.75m.75 1.5l-1.5 1.5m6 0l-1.5-1.5m-5.25 0l3.75-3.75m1.5 1.5l-1.5 1.5m1.5 0l1.5-1.5m-1.5 1.5l-1.5 1.5m6 0l-1.5-1.5m-1.5 1.5l3.75 3.75"
    />
  </svg>
);

export const TrophyIcon = ({ className }: IconProps): React.ReactNode => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M16.5 2.25a.75.75 0 0 0-1.5 0v1.125c-.383.023-.76.06-1.125.105-1.575.195-3.045.76-4.275 1.665C8.31 6.065 7.5 7.25 7.5 8.625V10.5h9V8.625c0-1.375-.81-2.56-2.085-3.36a11.193 11.193 0 0 0-4.275-1.665A11.23 11.23 0 0 0 9 5.625v2.625c0 .344.22.645.533.728.42.112.863.19 1.317.242V10.5h3.75V8.552c.38-.073.74-.18 1.08-.312a.75.75 0 0 0 .42-1.002Z" />
        <path fillRule="evenodd" d="M12 21a8.25 8.25 0 0 0 8.25-8.25V10.5h-1.875v2.25a6.375 6.375 0 0 1-12.75 0V10.5H3.75v2.25A8.25 8.25 0 0 0 12 21Z" clipRule="evenodd" />
    </svg>
);

export const DumbbellIcon = ({ className }: IconProps): React.ReactNode => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M21.75 9.75A2.25 2.25 0 0 0 19.5 7.5h-5.379a5.228 5.228 0 0 1-.88-1.562 3.014 3.014 0 0 0-5.482 0 5.227 5.227 0 0 1-.88 1.562H4.5A2.25 2.25 0 0 0 2.25 9.75v4.5A2.25 2.25 0 0 0 4.5 16.5h5.379c.348.81.8 1.536 1.36 2.162a3.014 3.014 0 0 0 5.482 0c.56-.626 1.012-1.352 1.36-2.162H19.5a2.25 2.25 0 0 0 2.25-2.25v-4.5Z" />
    </svg>
);

export const CheckIcon = ({ className }: IconProps): React.ReactNode => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
);
