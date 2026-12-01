import React from 'react';
import * as LucideIcons from 'lucide-react';
import { useData } from '../../context/DataContext';

/**
 * Renders a CMS-managed icon for a given page_slug & item_key.
 * Supports: 'lucide' (icon name), 'svg' (raw SVG markup), or 'image' (URL).
 * Falls back cleanly to `fallback` Lucide component if no custom override exists.
 */
export default function DynamicIcon({
  pageSlug,
  itemKey,
  fallback: FallbackIcon = LucideIcons.Sparkles,
  className = 'w-5 h-5',
  style = {},
}) {
  const { getPageIcon } = useData();
  const custom = pageSlug && itemKey ? getPageIcon(pageSlug, itemKey) : null;

  if (!custom) {
    return <FallbackIcon className={className} style={style} />;
  }

  if (custom.icon_type === 'image' && custom.icon_value) {
    return (
      <img
        src={custom.icon_value}
        alt={custom.label || itemKey}
        className={`${className} object-contain`}
        style={style}
      />
    );
  }

  if (custom.icon_type === 'svg' && custom.icon_value) {
    return (
      <span
        className={`inline-flex items-center justify-center ${className}`}
        style={{ color: custom.color || undefined, ...style }}
        dangerouslySetInnerHTML={{ __html: custom.icon_value }}
      />
    );
  }

  const LucideComp = LucideIcons[custom.icon_value] || FallbackIcon;
  return <LucideComp className={className} style={{ color: custom.color || undefined, ...style }} />;
}
