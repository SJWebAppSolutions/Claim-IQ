import React from 'react';
import { useNavigate } from 'react-router-dom';

type Props = {
  html: string;
  as?: 'div' | 'section';
  onSubmit?: (e: React.FormEvent<HTMLElement>) => void;
};

// Renders a block of the approved design's HTML. Internal links are routed
// through React Router so pages change without a full reload.
const Html = ({ html, onSubmit }: Props) => {
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as HTMLElement).closest('a');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.startsWith('/') && !href.startsWith('//') && !link.target) {
      e.preventDefault();
      navigate(href);
    }
  };

  return (
    <div
      style={{ display: 'contents' }}
      onClick={handleClick}
      onSubmit={onSubmit}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default Html;
