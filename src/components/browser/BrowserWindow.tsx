import type { ReactNode } from 'react';
import type { SectionId } from '../../data/sections';
import TabBar from './TabBar';
import Toolbar from './Toolbar';
import BookmarksBar from './BookmarksBar';

type Props = {
  current: SectionId;
  onNavigate: (id: SectionId) => void;
  onBack: () => void;
  onForward: () => void;
  onRefresh: () => void;
  canGoBack: boolean;
  canGoForward: boolean;
  loading: boolean;
  children: ReactNode;
};

export default function BrowserWindow({ current, onNavigate, children, loading, ...nav }: Props) {
  return (
    <div className="browser">
      <TabBar current={current} onNavigate={onNavigate} />
      <div className="browser-chrome">
        <Toolbar current={current} loading={loading} {...nav} />
        <BookmarksBar />
        <div className={`load-bar ${loading ? 'is-loading' : ''}`} aria-hidden="true" />
      </div>
      <div className="viewport" id="page-content" role="tabpanel" aria-busy={loading}>
        {children}
      </div>
    </div>
  );
}
