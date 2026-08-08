
import { StationContext } from '../context/StationContext';
import Overview from './views/Overview';
import ControlsView from './views/ControlsView';
import HistoryView from './views/HistoryView';
import AboutView from './views/AboutView';

export default function MainContent() {
  // eslint-disable-next-line no-undef
  const { activeTab } = useContext(StationContext);

  return (
    <main className="flex-1 overflow-y-auto bg-slate-100/60 p-4 sm:p-6 md:p-8">
      {activeTab === 'overview' && <Overview />}
      {activeTab === 'radio1' && <Overview />}
      {activeTab === 'radio2' && <Overview />}
      {activeTab === 'controls' && <ControlsView />}
      {activeTab === 'history' && <HistoryView />}
      {activeTab === 'about' && <AboutView />}
    </main>
  );
}