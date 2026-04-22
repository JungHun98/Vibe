'use client';

import type { EmojiStyles } from '@/src/hooks/useEmojiEditor';

interface Props {
  styles: EmojiStyles;
  onChange: (partial: Partial<EmojiStyles>) => void;
}

export default function StyleControls({ styles, onChange }: Props) {
  return (
    <div className="space-y-5">
      {/* 외곽선 */}
      <Section
        title="외곽선"
        enabled={styles.outline.enabled}
        onToggle={(v) =>
          onChange({ outline: { ...styles.outline, enabled: v } })
        }
      >
        <ColorPicker
          label="색상"
          value={styles.outline.color}
          onChange={(c) =>
            onChange({ outline: { ...styles.outline, color: c } })
          }
        />
        <Slider
          label="두께"
          min={1}
          max={20}
          value={styles.outline.width}
          onChange={(v) =>
            onChange({ outline: { ...styles.outline, width: v } })
          }
        />
      </Section>

      {/* 그림자 */}
      <Section
        title="그림자"
        enabled={styles.shadow.enabled}
        onToggle={(v) =>
          onChange({ shadow: { ...styles.shadow, enabled: v } })
        }
      >
        <ColorPicker
          label="색상"
          value={styles.shadow.color}
          onChange={(c) =>
            onChange({ shadow: { ...styles.shadow, color: c } })
          }
        />
        <Slider
          label="블러"
          min={0}
          max={30}
          value={styles.shadow.blur}
          onChange={(v) =>
            onChange({ shadow: { ...styles.shadow, blur: v } })
          }
        />
        <Slider
          label="X 오프셋"
          min={-20}
          max={20}
          value={styles.shadow.offsetX}
          onChange={(v) =>
            onChange({ shadow: { ...styles.shadow, offsetX: v } })
          }
        />
        <Slider
          label="Y 오프셋"
          min={-20}
          max={20}
          value={styles.shadow.offsetY}
          onChange={(v) =>
            onChange({ shadow: { ...styles.shadow, offsetY: v } })
          }
        />
      </Section>

      {/* 테두리 */}
      <Section
        title="테두리"
        enabled={styles.border.enabled}
        onToggle={(v) =>
          onChange({ border: { ...styles.border, enabled: v } })
        }
      >
        <ColorPicker
          label="색상"
          value={styles.border.color}
          onChange={(c) =>
            onChange({ border: { ...styles.border, color: c } })
          }
        />
        <Slider
          label="두께"
          min={1}
          max={10}
          value={styles.border.width}
          onChange={(v) =>
            onChange({ border: { ...styles.border, width: v } })
          }
        />
        <Slider
          label="라운드"
          min={0}
          max={100}
          value={styles.border.radius}
          onChange={(v) =>
            onChange({ border: { ...styles.border, radius: v } })
          }
        />
      </Section>

      {/* 패딩 */}
      <div>
        <Slider
          label="패딩"
          min={0}
          max={60}
          value={styles.padding}
          onChange={(v) => onChange({ padding: v })}
        />
      </div>
    </div>
  );
}

function Section({
  title,
  enabled,
  onToggle,
  children,
}: {
  title: string;
  enabled: boolean;
  onToggle: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-gray-200 rounded-lg p-3">
      <label className="flex items-center gap-2 cursor-pointer mb-2">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => onToggle(e.target.checked)}
          className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
        />
        <span className="text-sm font-medium text-gray-700">{title}</span>
      </label>
      {enabled && <div className="space-y-2 pl-6">{children}</div>}
    </div>
  );
}

function ColorPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-600">
      <span className="w-16">{label}</span>
      <input
        type="color"
        value={value.startsWith('#') ? value : '#000000'}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-8 rounded border border-gray-300 cursor-pointer"
      />
    </label>
  );
}

function Slider({
  label,
  min,
  max,
  value,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-600">
      <span className="w-16 shrink-0">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 h-1.5 accent-indigo-600"
      />
      <span className="w-8 text-right tabular-nums">{value}</span>
    </label>
  );
}
