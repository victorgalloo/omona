import { ResenaYelpPage, resenaYelpMetadata } from '@/components/site/ResenaYelp';

export const dynamic = 'force-static';
export const metadata = resenaYelpMetadata('en');

export default function Page() {
  return <ResenaYelpPage lang="en" />;
}
