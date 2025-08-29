'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useActionState, useTransition } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Loader2, Sparkles, UploadCloud } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { handleOptimizeImage, type OptimizeActionState } from '@/app/actions';
import { Switch } from '@/components/ui/switch';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  description: z.string().optional(),
  extraRepoUrl: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
  price: z.coerce.number().min(0, { message: 'Price must be a positive number.' }),
  supply: z.coerce.number().int().min(1, { message: 'Supply must be at least 1.' }),
  isGift: z.boolean().default(false),
  image: z.any()
});

const initialState: OptimizeActionState = {};

export function MintForm() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isOptimizing, startOptimizing] = useTransition();
  const optimizeFormRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const [optimizeState, optimizeAction] = useActionState(handleOptimizeImage, initialState);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      extraRepoUrl: '',
      price: 0,
      supply: 1,
      isGift: false,
    },
  });

  useEffect(() => {
    if (optimizeState?.error) {
      toast({
        variant: 'destructive',
        title: 'Optimization Failed',
        description: optimizeState.error,
      });
    }
    if (optimizeState?.optimizedImageUri) {
      setImagePreview(optimizeState.optimizedImageUri);
      toast({
        title: 'Success',
        description: 'Image optimized with AI!',
        className: 'bg-primary text-primary-foreground',
      });
    }
  }, [optimizeState, toast]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('image', file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        if (optimizeState) {
          optimizeState.optimizedImageUri = undefined;
          optimizeState.error = undefined;
        }
      };
      reader.readAsDataURL(file);
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: 'Mint Submitted (Mock)',
      description: 'Your NFT is being processed on the Stellar network.',
    });
  }

  const handleOptimizeClick = () => {
    if (imagePreview) {
      startOptimizing(() => {
        if (optimizeFormRef.current) {
          const formData = new FormData(optimizeFormRef.current);
          formData.set('imageUri', imagePreview);
          optimizeAction(formData);
        }
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create a New NFT</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>NFT Media</FormLabel>
                    <FormControl>
                      <div className="relative flex justify-center items-center w-full h-80 rounded-lg border-2 border-dashed border-border text-muted-foreground hover:border-primary transition-colors cursor-pointer">
                        {imagePreview ? (
                          <Image src={imagePreview} alt="NFT preview" fill className="object-contain rounded-lg p-2" />
                        ) : (
                          <div className="text-center">
                            <UploadCloud className="mx-auto h-12 w-12" />
                            <p>Click to upload or drag and drop</p>
                            <p className="text-xs">PNG or vector (MAX. 800x400px)</p>
                          </div>
                        )}
                        <Input
                          type="file"
                          accept="image/png, image/jpeg, image/svg+xml"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          onChange={handleFileChange}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {imagePreview && (
                <form ref={optimizeFormRef}>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleOptimizeClick}
                    disabled={isOptimizing}
                  >
                    {isOptimizing ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4 text-accent" />
                    )}
                    Optimize with AI
                  </Button>
                </form>
              )}
            </div>

            <div className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 'Legacy Orb'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="A detailed description of your NFT." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="extraRepoUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Extra Content Link (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="https://github.com/my-repo" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price (XLM)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="150.5" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="supply"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Supply</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="1" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
                <FormField
                control={form.control}
                name="isGift"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">Send as Gift</FormLabel>
                      <FormDescription>
                        Enable this to make the mint free for the receiver. The app will cover the network fees.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" size="lg">
                Mint & Sign with Freighter
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
