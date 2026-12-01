import { BottomNav } from './components/BottomNav';
import { Toast } from './components/Toast';
import { TopBar } from './components/TopBar';
import { useApp } from './state/store';
import { Basket } from './screens/shopper/Basket';
import { Confirmation } from './screens/shopper/Confirmation';
import { CookMode } from './screens/shopper/CookMode';
import { Deals } from './screens/shopper/Deals';
import { Feed } from './screens/shopper/Feed';
import { Fridge } from './screens/shopper/Fridge';
import { Impact } from './screens/shopper/Impact';
import { Loading } from './screens/shopper/Loading';
import { QuickPicks } from './screens/shopper/QuickPicks';
import { RecipePage } from './screens/shopper/RecipePage';
import { Settings } from './screens/shopper/Settings';
import { Swipe } from './screens/shopper/Swipe';
import { Welcome } from './screens/shopper/Welcome';
import { Inventory } from './screens/store/Inventory';
import { PairProducts } from './screens/store/PairProducts';
import { Report } from './screens/store/Report';
import { Rules } from './screens/store/Rules';
import { Scan } from './screens/store/Scan';
import { feed } from './state/logic';

export default function App() {
  const { s, d } = useApp();
  let body: JSX.Element;
  let nav: JSX.Element | null = null;

  if (s.mode === 'shopper') {
    if (!s.onboarded) {
      const Step = { welcome: Welcome, swipe: Swipe, picks: QuickPicks, loading: Loading }[s.onboardStep];
      body = <div className="screen no-nav" key={s.onboardStep}><Step /></div>;
    } else {
      const v = s.shopperView;
      if (v?.type === 'recipe') body = <RecipePage key={v.id} id={v.id} />;
      else if (v?.type === 'confirm') body = <Confirmation orderId={v.orderId} />;
      else if (v?.type === 'settings') body = <Settings />;
      else if (v?.type === 'cook') body = <CookMode key={v.id + (v.key ?? '')} id={v.id} cookKey={v.key} from={v.from} />;
      else body = { home: <Feed />, deals: <Deals />, basket: <Basket />, fridge: <Fridge />, impact: <Impact /> }[s.shopperTab];
      const newCount = feed(s).recipes.filter((r) => r.isNew).length;
      if (v?.type !== 'cook') nav = (
        <BottomNav
          active={v ? (v.type === 'recipe' || v.type === 'confirm' ? 'home' : s.shopperTab) : s.shopperTab}
          onChange={(tab) => d({ type: 'shopperTab', tab })}
          items={[
            { id: 'home', label: 'Shop', icon: '🛒', badge: newCount },
            { id: 'deals', label: 'Deals', icon: '🏷️' },
            { id: 'basket', label: 'Basket', icon: '🧺', badge: s.basket.length },
            { id: 'fridge', label: 'Fridge', icon: '🧊', badge: s.fridge.filter((f) => f.from !== 'pantry' && f.expiryDay - s.day <= 1 && f.expiryDay >= s.day).length },
            { id: 'impact', label: 'Impact', icon: '🌱' },
          ]}
        />
      );
    }
  } else {
    if (s.storeView === 'pair') body = <PairProducts />;
    else body = { inventory: <Inventory />, scan: <Scan />, rules: <Rules />, report: <Report /> }[s.storeTab];
    nav = (
      <BottomNav
        active={s.storeTab}
        onChange={(tab) => d({ type: 'storeTab', tab })}
        items={[
          { id: 'inventory', label: 'Inventory', icon: '📋' },
          { id: 'scan', label: 'Scan', icon: '📷' },
          { id: 'rules', label: 'Rules', icon: '🎚️' },
          { id: 'report', label: 'Report', icon: '📈' },
        ]}
      />
    );
  }

  return (
    <div className="app">
      <TopBar />
      {body}
      {nav}
      <Toast />
    </div>
  );
}
