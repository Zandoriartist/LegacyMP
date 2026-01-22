import { PageHeader } from '@/components/layout/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { mockUser } from '@/lib/data';
import Image from 'next/image';

export default function ProfilePage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Your Profile" subtitle="Manage your public presence and wallet connections." />
      <div className="flex-1 p-6 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Profile Settings</CardTitle>
            <CardDescription>Update your information. Changes will be visible to other users.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 rounded-full overflow-hidden">
                    <Image src={mockUser.avatarUrl} alt={mockUser.displayName} fill className="object-cover" data-ai-hint="user avatar" />
                </div>
                <div className='flex-1'>
                    <Label htmlFor="avatar">Profile Picture</Label>
                    <Input id="avatar" type="file" />
                    <p className="text-xs text-muted-foreground mt-1">Upload a PNG or select an NFT from your wallet.</p>
                </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="displayName">Display Name</Label>
              <Input id="displayName" defaultValue={mockUser.displayName} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" placeholder="Tell everyone a little about yourself." defaultValue={mockUser.bio} />
            </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="twitter">Twitter Handle</Label>
                    <Input id="twitter" placeholder="@username" defaultValue={mockUser.socials.twitter} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="github">GitHub Username</Label>
                    <Input id="github" placeholder="username" defaultValue={mockUser.socials.github} />
                </div>
            </div>

            <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
              <div className='flex-1'>
                <Label>Connected Stellar Wallet</Label>
                <p className="text-sm font-mono text-muted-foreground">{mockUser.wallets[0].addr}</p>
              </div>
              <Button variant="outline">Link New Wallet</Button>
            </div>
             <div className="flex items-center justify-between space-x-2">
              <div>
                <Label>Hide Wallet Address</Label>
                <p className="text-xs text-muted-foreground">If enabled, your wallet address will not be public.</p>
              </div>
              <Switch id="hide-wallet" />
            </div>


          </CardContent>
          <CardFooter>
            <Button>Save Changes</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
