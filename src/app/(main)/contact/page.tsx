import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ContactForm } from '@/components/ContactForm';
import { Mail, MapPin, Phone } from 'lucide-react';

const faqs = [
  {
    category: 'Comenzi și Livrare',
    questions: [
      {
        q: 'Care este timpul de livrare pentru produsele din stoc?',
        a: 'Pentru produsele aflate în stoc, livrarea se face de obicei în 3-5 zile lucrătoare în zona Suceava și Neamț. Pentru alte localități, timpul poate varia.',
      },
      {
        q: 'Oferiți montaj pentru mobilier?',
        a: 'Da, oferim servicii complete de montaj pentru tot mobilierul achiziționat de la noi, contra unui cost suplimentar. Vă rugăm să solicitați acest serviciu la plasarea comenzii.',
      },
    ],
  },
  {
    category: 'Produse și Materiale',
    questions: [
      {
        q: 'Ce materiale folosiți?',
        a: 'Folosim o gamă largă de materiale, de la PAL melaminat și MDF, la lemn masiv. Punem accent pe materiale sustenabile și finisaje ecologice, non-toxice.',
      },
      {
        q: 'Pot vedea produsele într-un showroom?',
        a: 'Da, vă așteptăm în showroom-ul nostru pentru a vedea o selecție de produse și mostre de materiale. Adresa și programul sunt afișate pe această pagină.',
      },
    ],
  },
  {
    category: 'Proiecte Personalizate',
    questions: [
      {
        q: 'Cât durează realizarea unei bucătării la comandă?',
        a: 'Timpul de execuție pentru o bucătărie la comandă variază în funcție de complexitatea proiectului, de obicei între 4 și 8 săptămâni de la aprobarea finală a designului.',
      },
      {
        q: 'Ce include procesul de proiectare?',
        a: 'Procesul nostru de proiectare include o consultație inițială, măsurători la fața locului, crearea de randări 3D pentru a vizualiza spațiul și ajustări conform feedback-ului dumneavoastră.',
      },
    ],
  },
];

export default function ContactPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-card py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Contactează-ne
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Ai o întrebare sau vrei să începi un proiect? Suntem aici pentru a te ajuta. Completează formularul sau folosește detaliile de mai jos.
          </p>
        </div>
      </section>

      {/* Contact Form & Details */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Detalii de Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold text-foreground">Telefon</h3>
                      <a href="tel:+40123456789" className="hover:text-primary transition-colors">0123 456 789</a>
                    </div>
                  </div>
                   <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold text-foreground">Email</h3>
                      <a href="mailto:contact@ilaria.ro" className="hover:text-primary transition-colors">contact@ilaria.ro</a>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                 <CardHeader>
                  <CardTitle className="text-2xl">Showroom</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-primary mt-1" />
                     <div>
                      <h3 className="font-semibold text-foreground">Adresă</h3>
                      <p>Strada Exemplului Nr. 123, Suceava, România</p>
                    </div>
                  </div>
                   <div>
                      <h3 className="font-semibold text-foreground mb-2">Program</h3>
                      <p>Luni - Vineri: 09:00 - 18:00</p>
                      <p>Sâmbătă: 10:00 - 14:00</p>
                      <p>Duminică: Închis</p>
                    </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Întrebări Frecvente
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            {faqs.map((category) => (
              <div key={category.category} className="mb-8">
                <h3 className="text-2xl font-bold mb-4">{category.category}</h3>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((faq, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                      <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
