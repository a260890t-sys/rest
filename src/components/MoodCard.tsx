import type { MoodPreset } from '../data/moods';
import { MoodIconSvg } from './MoodIconSvg';

interface MoodCardProps {
  mood: MoodPreset;
  isSelected: boolean;
  onSelect: (mood: MoodPreset) => void;
}

export function MoodCard({ mood, isSelected, onSelect }: MoodCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(mood)}
      aria-pressed={isSelected}
      className={`group relative flex flex-col items-start justify-between text-left w-full min-h-[124px] sm:min-h-[136px] p-4 sm:p-5 rounded-xl border-[1.5px] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#24211C] dark:focus-visible:ring-[#E9E4D8] dark:focus-visible:ring-offset-[#161513] active:translate-y-[1px] ${
        isSelected
          ? mood.surfaceActiveClass
          : 'bg-[#FAF8F3] dark:bg-[#1D1C19] border-[#DCD6C8] dark:border-[#2E2C27] hover:border-[#ABA394] dark:hover:border-[#524E45] hover:bg-[#FFFFFF] dark:hover:bg-[#23211E]'
      }`}
    >
      <div className="flex items-start justify-between w-full gap-3">
        <div
          className={`transition-transform duration-150 group-hover:-rotate-3 ${
            isSelected
              ? mood.textAccentClass
              : 'text-[#332F29] dark:text-[#DDD7CA]'
          }`}
        >
          <MoodIconSvg moodId={mood.id} className="w-12 h-12 sm:w-[54px] sm:h-[54px]" />
        </div>

        <span className="font-timer text-xs font-light text-[#756E63] dark:text-[#9A9386] whitespace-nowrap shrink-0">
          {mood.durationSec}秒
        </span>
      </div>

      <div className="mt-3 w-full">
        <div className="font-display text-lg sm:text-[19px] font-normal tracking-tight text-[#24211C] dark:text-[#EAE4D8]">
          {mood.label}
        </div>
        <p className="mt-0.5 text-xs sm:text-[13px] font-light text-[#6B6459] dark:text-[#9D968A] line-clamp-1">
          {mood.shortSub}
        </p>
      </div>
    </button>
  );
}
