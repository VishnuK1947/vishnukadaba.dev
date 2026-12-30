import { Analytics } from '@vercel/analytics/react';
import { Bio, WorkExperience, Projects, SocialLinks, HoverCardPage, NotFound } from './components';

export default function App({ pathname = '/' }: { pathname?: string }) {
  return (
    <>
      {pathname === '/' ? (
        <HoverCardPage>
          <Bio />
          <WorkExperience />
          <Projects />
          <SocialLinks />
        </HoverCardPage>
      ) : (
        <NotFound />
      )}
      <Analytics />
    </>
  );
}
