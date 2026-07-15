import { cn } from '@/lib/utils';

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn('border-t border-gray-200 bg-gray-50 px-4 py-6', className)}>
      <div className="mx-auto max-w-4xl space-y-3 text-center text-xs text-gray-500">
        <p className="font-medium text-gray-600">
          Not a substitute for clinical judgment.
        </p>
        <p>
          Based on the AHA/ACC/ESC/WHF Expert Consensus Document: Second Universal Definition
          of Heart Failure (2026). Walsh MN, et al. Circulation. 2026;153:e00–e00.
          Always refer to the full document for complete recommendations.
        </p>
        <p className="text-gray-400">HF Definition 2026 v0.1.0</p>
      </div>
    </footer>
  );
}