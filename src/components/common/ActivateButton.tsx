import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import type { ActivateOutcome } from '../../services/haFrontend';
import { ACTIVATE_MESSAGES } from '../../services/activateMessages';

interface ActivateButtonProps {
  themeName: string;
  activate: (name: string) => Promise<ActivateOutcome>;
}

export const ActivateButton: React.FC<ActivateButtonProps> = ({ themeName, activate }) => {
  const [busy, setBusy] = useState(false);
  const [outcome, setOutcome] = useState<ActivateOutcome | null>(null);

  const handleClick = async () => {
    setBusy(true);
    setOutcome(await activate(themeName));
    setBusy(false);
  };

  return (
    <div className="flex-1 space-y-1">
      <button
        onClick={handleClick}
        disabled={busy}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-500/20 transition-all disabled:opacity-50"
      >
        <Zap className="w-4 h-4" />
        <span>{busy ? 'Applying...' : 'Apply theme now'}</span>
      </button>
      {outcome && (
        <p role="status" className="text-[11px] text-slate-300">
          {ACTIVATE_MESSAGES[outcome]}
        </p>
      )}
    </div>
  );
};
