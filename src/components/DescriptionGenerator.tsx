'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { generateProductDescription, GenerateProductDescriptionInput, GenerateProductDescriptionOutput } from '@/ai/flows/generate-product-descriptions';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  productName: z.string().min(3, { message: 'Numele produsului este obligatoriu.' }),
  keyFeatures: z.string().min(10, { message: 'Caracteristicile cheie sunt obligatorii.' }),
  sustainableMaterials: z.string().min(10, { message: 'Materialele sustenabile sunt obligatorii.' }),
});

export default function DescriptionGenerator() {
  const [generationResult, setGenerationResult] = useState<GenerateProductDescriptionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: '',
      keyFeatures: '',
      sustainableMaterials: '',
    },
  });

  async function onSubmit(values: GenerateProductDescriptionInput) {
    setIsLoading(true);
    setGenerationResult(null);
    try {
      const result = await generateProductDescription(values);
      setGenerationResult(result);
    } catch (error) {
      console.error('Generation failed:', error);
      toast({
        variant: 'destructive',
        title: 'Generare eșuată',
        description: 'A apărut o eroare. Vă rugăm să încercați din nou.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="h-6 w-6" />
            Generator Descrieri de Produs
          </CardTitle>
          <CardDescription>
            Introduceți detaliile produsului pentru a genera o descriere de marketing optimizată, în limba română.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="productName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nume Produs</FormLabel>
                    <FormControl>
                      <Input placeholder="ex: Canapea 'Nordic Comfort'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="keyFeatures"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Caracteristici Cheie</FormLabel>
                    <FormControl>
                      <Textarea placeholder="ex: Design scandinav, 3 locuri, confortabilă" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sustainableMaterials"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Materiale Sustenabile</FormLabel>
                    <FormControl>
                      <Textarea placeholder="ex: Cadru din lemn de pin certificat FSC, tapițerie din poliester reciclat" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Se generează...
                  </>
                ) : (
                  'Generează Descriere'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-accent" />
            Descriere Generată
          </CardTitle>
          <CardDescription>
            Aici va apărea descrierea generată. O puteți copia și edita după cum este necesar.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          {isLoading && (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {generationResult && (
            <Textarea
              readOnly
              value={generationResult.productDescription}
              className="w-full h-full min-h-[300px] bg-muted/50"
            />
          )}
          {!isLoading && !generationResult && (
            <div className="flex items-center justify-center h-full text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
                <p>Descrierea va fi afișată aici după generare.</p>
            </div>
          )}
        </CardContent>
        {generationResult && (
          <CardFooter>
            <Button
              variant="secondary"
              onClick={() => {
                navigator.clipboard.writeText(generationResult.productDescription);
                toast({ title: 'Copiat!', description: 'Descrierea a fost copiată în clipboard.' });
              }}
            >
              Copiază Textul
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
