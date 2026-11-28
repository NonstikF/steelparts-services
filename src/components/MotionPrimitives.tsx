import React from 'react';
import {
  motion,
  useSpring,
  useScroll,
  useReducedMotion,
} from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';

export const PRECISION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#6EC80E] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 22,
  className = '',
}) => {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay, ease: PRECISION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ActionButtonProps {
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  target?: string;
  rel?: string;
  variant?: 'primary' | 'dark' | 'outlineLight' | 'outlineDark';
  size?: 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  href,
  onClick,
  type = 'button',
  target,
  rel,
  variant = 'primary',
  size = 'md',
  children,
  icon,
  className = '',
}) => {
  const baseStyles =
    'group inline-flex items-center justify-center gap-2.5 rounded-md font-semibold whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EC80E] cursor-pointer';

  const variantStyles = {
    primary: 'bg-[#6EC80E] text-[#0c0e10] hover:bg-[#7EE216]',
    dark: 'bg-[#14171b] text-white hover:bg-[#232830]',
    outlineLight:
      'bg-white/10 text-white border border-white/25 hover:bg-white/20 backdrop-blur-sm',
    outlineDark:
      'bg-white text-[#111317] border border-[#d0d5dd] hover:border-[#111317] hover:bg-[#f5f6f7]',
  }[variant];

  const sizeStyles =
    size === 'lg' ? 'px-6 py-3.5 text-[15px]' : 'px-4 py-2.5 text-sm';

  const inner = (
    <>
      <span>{children}</span>
      <span className="inline-flex transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        {icon || <ArrowUpRight weight="bold" className="w-4 h-4" />}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
    >
      {inner}
    </button>
  );
};
