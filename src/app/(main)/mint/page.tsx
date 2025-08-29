import { PageHeader } from '@/components/layout/page-header';
import { MintForm } from './mint-form';

export default function MintPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Mint an NFT" subtitle="Create your unique digital asset." />
      <div className="flex-1 p-6 md:p-8">
        <MintForm />
      </div>
    </div>
  );
}
