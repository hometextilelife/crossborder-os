import React from 'react';

interface BrandLogoProps {
  /** 图标像素尺寸，默认 20 */
  iconSize?: number;
  /** 文字字号样式，默认适配导航栏 */
  textClassName?: string;
  /** 是否仅显示图标 */
  iconOnly?: boolean;
}

/**
 * SinoDossier 专属品牌标志：商业尽调档案折角 + 核验盾勾印记
 */
export const BrandMark: React.FC<{ size?: number; className?: string }> = ({
  size = 20,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    {/* 档案外框与右上折角 */}
    <path
      d="M5.5 3.25H13.6L18.5 8.15V12.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-primary"
    />
    <path
      d="M13.5 3.25V8.25H18.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-primary"
    />
    <path
      d="M11.75 20.75H5.5C4.5335 20.75 3.75 19.9665 3.75 19V5C3.75 4.0335 4.5335 3.25 5.5 3.25"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-primary"
    />
    {/* 档案正文证据线条 */}
    <path
      d="M7.5 11.25H13.25"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      className="text-primary opacity-85"
    />
    <path
      d="M7.5 14.75H10.75"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      className="text-primary opacity-65"
    />
    {/* 右下角官方核验印章 */}
    <circle
      cx="16.75"
      cy="17"
      r="4.25"
      className="fill-background stroke-trend-green"
      strokeWidth="1.75"
    />
    <path
      d="M14.95 17.05L16.2 18.3L18.65 15.8"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-trend-green"
    />
  </svg>
);

export const BrandLogo: React.FC<BrandLogoProps> = ({
  iconSize = 20,
  textClassName = 'text-sm',
  iconOnly = false,
}) => (
  <span className="inline-flex items-center gap-2 select-none">
    <BrandMark size={iconSize} />
    {!iconOnly && (
      <span className={`font-semibold tracking-tight text-foreground ${textClassName}`}>
        SinoDossier
      </span>
    )}
  </span>
);
