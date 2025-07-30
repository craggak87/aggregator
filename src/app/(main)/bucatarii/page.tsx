import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { kitchenProjects } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function BucatariiPage() {
  const featuredProject = kitchenProjects[0];
  const otherProjects = kitchenProjects.slice(1);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-card py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Proiecte de Bucătării La Comandă
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            Explorați portofoliul nostru de bucătării personalizate, create pentru a inspira. De la designul inițial la instalarea finală, transformăm viziunea dumneavoastră în realitate în zona Suceava și Neamț.
          </p>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative h-80 md:h-auto">
                <Image
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint={featuredProject.aiHint}
                  className="transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-foreground">{featuredProject.title}</h2>
                <p className="mt-4 text-muted-foreground">{featuredProject.clientGoal}</p>
                <ul className="mt-6 space-y-2 text-foreground">
                  {featuredProject.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <svg className="h-5 w-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </section>
      
      {/* Project Showcase */}
      <section className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Galerie de Proiecte</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((project) => (
              <Card key={project.id} className="group overflow-hidden">
                <div className="relative h-64">
                  <Image
                    src={project.image}
                    alt={project.title}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint={project.aiHint}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="mt-2 text-muted-foreground">{project.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="bg-primary text-primary-foreground rounded-xl p-8 md:p-12 text-center shadow-lg">
            <h2 className="text-3xl font-bold sm:text-4xl">Ești Gata să Creezi Bucătăria Visurilor Tale?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg">Contactează-ne astăzi pentru o consultație gratuită și hai să începem proiectul tău.</p>
            <div className="mt-8">
              <Button asChild size="lg" variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/contact">
                  Solicită o Ofertă <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
