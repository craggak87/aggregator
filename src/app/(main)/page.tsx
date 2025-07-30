import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { kitchenProjects } from '@/lib/data';
import { ArrowRight, ChefHat, Sofa } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  const featuredKitchen = kitchenProjects[0];
  const otherKitchens = kitchenProjects.slice(1, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-card py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Mobila Ilaria: Transformă-ți Casa cu Stil și Calitate.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Creăm mobilier personalizat pentru bucătării și întreaga casă, cu focus pe design modern, materiale sustenabile și servicii locale în Suceava și Neamț.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/produse">
                Explorează Colecția
                <Sofa className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/bucatarii">
                Proiecte Personalizate de Bucătării
                <ChefHat className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Custom Kitchens */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Bucătării la Comandă în Suceava și Neamț
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
              Vă ajutăm să creați bucătăria visurilor voastre, un spațiu unic care combină funcționalitatea cu estetica modernă. De la design la instalare, suntem alături de voi.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Link href={`/bucatarii`} className="group relative col-span-1 md:col-span-2 lg:col-span-2 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <Image
                src={featuredKitchen.image}
                alt={featuredKitchen.title}
                width={800}
                height={600}
                data-ai-hint={featuredKitchen.aiHint}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-bold text-white">{featuredKitchen.title}</h3>
                <p className="mt-2 text-base text-gray-200">{featuredKitchen.description}</p>
              </div>
            </Link>
            <div className="grid grid-rows-2 gap-8">
              {otherKitchens.map((project) => (
                <Link key={project.id} href={`/bucatarii`} className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={400}
                    height={300}
                    data-ai-hint={project.aiHint}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Furniture Catalog & About Us Snippet */}
      <section className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <Card className="flex flex-col justify-between">
              <CardHeader>
                <CardTitle className="text-3xl">Catalog de Mobilier</CardTitle>
                <CardDescription className="text-base">
                  Descoperiți colecția noastră de mobilier pentru living, dining și dormitor. Piese moderne, sustenabile și accesibile, create pentru a aduce confort și stil în casa dumneavoastră.
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <Button asChild size="lg" className="w-full sm:w-auto">
                    <Link href="/produse">
                        Vezi Produsele <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                 </Button>
              </CardContent>
            </Card>

            <Card className="flex flex-col justify-between">
              <CardHeader>
                <CardTitle className="text-3xl">Povestea Noastră</CardTitle>
                <CardDescription className="text-base">
                  La Mobila Ilaria, credem în puterea designului de a transforma un spațiu. Misiunea noastră este să oferim mobilier de calitate, durabil și accesibil, creat cu respect pentru mediu și pentru clienții noștri.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                    <Link href="/despre-noi">
                        Citește mai mult <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

    </div>
  );
}
