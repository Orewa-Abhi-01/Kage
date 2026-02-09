import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTransition } from '../../hooks/useTransition';

const TransitionLink = ({
  to,
  children,
  className = '',
  onClick,
  ...props
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { playTransition, isTransitioning } = useTransition();

  const handleClick = (e) => {
    e.preventDefault();

    if (isTransitioning) return;

    // Call custom onClick if provided
    if (onClick) {
      onClick(e);
    }

    // Play transition animation
    playTransition(location.pathname, to, () => {
      // Navigate after transition completes
      navigate(to);
    });
  };

  return (
    <Link
      to={to}
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  );
};

export default TransitionLink;