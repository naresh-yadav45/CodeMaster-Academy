import { lazy, Suspense } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import { Page } from './components/shared';

const Languages = lazy(() => import('./pages/Languages'));
const LanguagePage = lazy(() => import('./pages/LanguagePage'));
const TopicPage = lazy(() => import('./pages/TopicPage'));
const Dsa = lazy(() => import('./pages/Dsa').then((m) => ({ default: m.Dsa })));
const DsaTopic = lazy(() => import('./pages/Dsa').then((m) => ({ default: m.DsaTopic })));
const Visualizers = lazy(() => import('./pages/Visualizers'));
const Playground = lazy(() => import('./pages/Playground'));
const Compare = lazy(() => import('./pages/Compare'));
const Debug = lazy(() => import('./pages/Debug'));
const Toolkit = lazy(() => import('./pages/Toolkit'));
const Videos = lazy(() => import('./pages/Videos'));
const Library = lazy(() => import('./pages/Library').then((m) => ({ default: m.Library })));
const Article = lazy(() => import('./pages/Library').then((m) => ({ default: m.Article })));
const Resources = lazy(() => import('./pages/Misc').then((m) => ({ default: m.Resources })));
const About = lazy(() => import('./pages/Misc').then((m) => ({ default: m.About })));
const Learning = lazy(() => import('./pages/Misc').then((m) => ({ default: m.Learning })));

const Loading = () => <Page><p role="status" className="text-muted">Loading…</p></Page>;
const NotFound = () => <Page><h1 className="text-3xl font-extrabold">Page not found</h1><p className="mt-2 text-muted">That address does not match a page. Go to the <Link className="font-semibold text-brand" to="/">home page</Link> or the <Link className="font-semibold text-brand" to="/languages">languages</Link>.</p></Page>;

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="languages" element={<Languages />} />
          <Route path="languages/:lang" element={<LanguagePage />} />
          <Route path="languages/:lang/:slug" element={<TopicPage />} />
          <Route path="dsa" element={<Dsa />} />
          <Route path="dsa/:slug" element={<DsaTopic />} />
          <Route path="visualizers" element={<Visualizers />} />
          <Route path="visualizers/:tool" element={<Visualizers />} />
          <Route path="playground" element={<Playground />} />
          <Route path="compare" element={<Compare />} />
          <Route path="debugging" element={<Debug />} />
          <Route path="toolkit" element={<Toolkit />} />
          <Route path="toolkit/:tool" element={<Toolkit />} />
          <Route path="videos" element={<Videos />} />
          <Route path="library" element={<Library />} />
          <Route path="library/:id" element={<Article />} />
          <Route path="resources" element={<Resources />} />
          <Route path="about" element={<About />} />
          <Route path="learning" element={<Learning />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
