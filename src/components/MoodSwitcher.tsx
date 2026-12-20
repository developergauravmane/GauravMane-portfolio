import { SCENE_MOODS, type SceneMoodKey } from '../data/portfolio';

interface MoodSwitcherProps {
  mood: SceneMoodKey;
  onChange: (mood: SceneMoodKey) => void;
  compact?: boolean;
}

export function MoodSwitcher({ mood, onChange, compact = false }: MoodSwitcherProps) {
  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full bg-surface/90 border border-outline-variant ${
        compact ? 'p-1' : 'p-1.5'
      }`}
      role="radiogroup"
      aria-label="3D scene lighting mood"
    >
      {SCENE_MOODS.map((item) => {
        const active = mood === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(item.id)}
            className={`inline-flex items-center gap-1.5 rounded-full font-label transition-colors cursor-pointer whitespace-nowrap ${
              compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-label-sm'
            } ${
              active
                ? 'bg-surface-container-high text-on-surface border border-outline'
                : 'text-on-surface-variant hover:text-on-surface border border-transparent'
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: item.swatch }}
              aria-hidden="true"
            />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
