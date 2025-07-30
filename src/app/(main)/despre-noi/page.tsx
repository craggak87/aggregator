import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gem, Leaf, Palette } from 'lucide-react';

const values = [
  {
    icon: Leaf,
    title: 'Durabilitate și Calitate',
    description: 'Folosim materiale sustenabile și procese de producție responsabile pentru a crea mobilier care durează. Calitatea nu este un compromis, ci o promisiune.',
    color: 'text-primary',
  },
  {
    icon: Palette,
    title: 'Design Modern, Accesibil',
    description: 'Credem că designul de calitate ar trebui să fie accesibil tuturor. Oferim piese de mobilier cu un design modern și atemporal, la prețuri corecte.',
    color: 'text-accent',
  },
  {
    icon: Gem,
    title: 'Măiestrie Locală',
    description: 'Fiecare piesă este realizată cu grijă în atelierele noastre locale. Sprijinim comunitatea și garantăm o atenție deosebită la detalii în tot ceea ce facem.',
    color: 'text-secondary-foreground',
  },
];

export default function DespreNoiPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-card py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Valorile Noastre
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            La Ilaria Interiors, suntem ghidați de un set de valori fundamentale care ne definesc munca, produsele și relația cu clienții.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                    <value.icon className={`h-8 w-8 ${value.color}`} />
                  </div>
                  <CardTitle className="text-2xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story and Mission Section */}
      <section className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Povestea Noastră
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Fondată din pasiune pentru design și tâmplărie, Mobila Ilaria a început ca un mic atelier în inima Bucovinei. De-a lungul anilor, am crescut, dar am păstrat aceeași dedicare pentru măiestrie și calitate. Am evoluat de la piese individuale la proiecte complete de amenajare, specializându-ne în bucătării la comandă care devin sufletul casei. Călătoria noastră este definită de fiecare client mulțumit și fiecare casă pe care am ajutat-o să devină "acasă".
              </p>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
                <div
                    className="h-96 w-full bg-cover bg-center"
                    style={{ backgroundImage: 'url(https://placehold.co/600x400.png)'}}
                    data-ai-hint="workshop interior"
                ></div>
            </div>
          </div>
          <div className="mt-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Misiunea Noastră
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
              Ne propunem să continuăm să inovăm în designul de mobilier, integrând tehnologii noi și materiale sustenabile. Viziunea noastră este să devenim un punct de referință pentru calitatea și designul de mobilier în regiune, oferind soluții complete care îmbunătățesc calitatea vieții clienților noștri, cu respect pentru planetă și pentru comunitate.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
