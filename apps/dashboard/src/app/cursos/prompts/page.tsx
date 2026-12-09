import { PromptsPage, promptsMetadata } from '@/components/site/CursosPrompts';

export const dynamic = 'force-static';
export const metadata = promptsMetadata();

export default function Page() {
  return <PromptsPage />;
}
