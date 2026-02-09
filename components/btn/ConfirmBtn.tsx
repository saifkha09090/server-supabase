'use client';

import { FormEvent, ReactNode } from 'react';
import { useFormStatus } from 'react-dom';

type props = {
  children: ReactNode;
  confirmText?: string;
  className?: string;
}

export default function ConfirmBtn({
  children,
  confirmText = 'Are you sure?',
  className = '',
}: props) {
  const { pending } = useFormStatus();

  const onClick = (e: FormEvent) => {
    if (pending) return;
    const ok = window.confirm(confirmText);
    if (!ok) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <button
      type="submit"
      onClick={onClick}
      disabled={pending}
      className={`${className} ${pending ? 'opacity-70 cursor-not-allowed' : ''}`}
    >
      {pending ? 'Deleting…' : children}
    </button>
  );
}