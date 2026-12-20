import { ArrowLeft, ArrowRight, Lock, RotateCw, Sparkle } from 'lucide-react';
import { profile } from '../../data/content';
import type { SectionId } from '../../data/sections';

type Props = {
  current: SectionId;
  onBack: () => void;
  onForward: () => void;
  onRefresh: () => void;
  canGoBack: boolean;
  canGoForward: boolean;
  loading: boolean;
};

export default function Toolbar({ current, onBack, onForward, onRefresh, canGoBack, canGoForward, loading }: Props) {
  return (
    <div className="toolbar">
      <div className="nav-buttons">
        <button className="icon-btn" onClick={onBack} disabled={!canGoBack} aria-label="Back">
          <ArrowLeft size={17} />
        </button>
        <button className="icon-btn" onClick={onForward} disabled={!canGoForward} aria-label="Forward">
          <ArrowRight size={17} />
        </button>
        <button className={`icon-btn ${loading ? 'is-spinning' : ''}`} onClick={onRefresh} aria-label="Refresh">
          <RotateCw size={16} />
        </button>
      </div>
      <div className="address-bar" aria-label="Current page">
        <Lock size={13} aria-hidden="true" className="address-lock" />
        <span className="address-text">
          <span className="address-domain">{profile.domain}</span>
          <span className="address-path">/{current}</span>
        </span>
      </div>
      <span className="toolbar-badge" title="Made with care">
        <Sparkle size={16} aria-hidden="true" />
      </span>
    </div>
  );
}
