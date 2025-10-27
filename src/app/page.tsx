'use client';

import { Heart } from 'lucide-react';
import ComplimentsList from '@/components/ComplimentsList';
import AiSummary from '@/components/AiSummary';
import ComplimentForm from '@/components/ComplimentForm';
import { useState } from 'react';

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleComplimentAdded = () => {
    setRefreshKey(prevKey => prevKey + 1);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body flex flex-col">
      <header className="p-4 flex justify-between items-center border-b sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <h1 className="text-xl md:text-2xl font-headline flex items-center gap-2">
          <Heart className="text-primary" />
          Pentru Paula
        </h1>
      </header>

      <main className="p-4 md:p-8 flex-grow">
        <section className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4">
            Pentru cea mai dragă Paula,
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-foreground/80">
            Acesta este micul nostru colț de lume, un loc unde gândurile mele pentru tine prind viață. Fiecare cuvânt de aici este o mică declarație, un ecou al bucuriei pe care o aduci în viața mea.
          </p>
        </section>
        
        <div className="space-y-12">
          <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <ComplimentForm onComplimentAdded={handleComplimentAdded} />
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-6">
                <h3 className="text-3xl font-headline text-center">Gândurile mele, răspunsurile tale</h3>
                <AiSummary />
              </div>
              <ComplimentsList key={refreshKey} />
            </div>
        </div>
      </main>
      <footer className="text-center p-4 mt-12 border-t">
        <p className="text-sm text-foreground/60">Creat cu dragoste, special pentru tine.</p>
      </footer>
    </div>
  );
}
