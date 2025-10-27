'use client';

import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, orderBy, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Heart, WifiOff } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

type Compliment = {
  id: string;
  text: string;
  createdAt: { toDate: () => Date } | null;
  response: {
    text: string;
    createdAt: { toDate: () => Date };
  } | null;
};

function ComplimentCard({ compliment }: { compliment: Compliment }) {
  const [responseText, setResponseText] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleResponseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!responseText.trim()) return;
    setLoading(true);

    try {
      const complimentRef = doc(db, 'compliments', compliment.id);
      await updateDoc(complimentRef, {
        response: {
          text: responseText,
          createdAt: serverTimestamp(),
        },
      });
      setResponseText('');
      toast({
        title: 'Super!',
        description: 'Răspunsul tău a fost adăugat.',
      });
    } catch (error) {
      console.error('Error adding response:', error);
      toast({
        variant: 'destructive',
        title: 'Oh, nu!',
        description: 'Ceva nu a funcționat. Te rog, încearcă din nou.',
      });
    } finally {
      setLoading(false);
    }
  };

  const formattedDate = compliment.createdAt
    ? compliment.createdAt.toDate().toLocaleDateString('ro-RO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Chiar acum';

  return (
    <Card className="overflow-hidden shadow-sm transition-all hover:shadow-lg border-primary/10 flex flex-col">
      <CardHeader className="flex-grow">
        <CardTitle className="font-normal text-lg font-body">{compliment.text}</CardTitle>
        <p className="text-xs text-foreground/60 pt-2">{formattedDate}</p>
      </CardHeader>
      <CardContent>
        {compliment.response ? (
          <div className="bg-secondary/50 p-4 rounded-md mt-4">
            <p className="italic text-foreground/80">„{compliment.response.text}”</p>
            <p className="text-right text-xs mt-2 text-foreground/60">- Paula</p>
          </div>
        ) : (
          <form onSubmit={handleResponseSubmit} className="space-y-2 mt-4">
            <Textarea
              placeholder="Scrie un răspuns..."
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              rows={2}
            />
            <Button type="submit" size="sm" disabled={loading}>
              {loading ? 'Se trimite...' : 'Răspunde'}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}

export default function ComplimentsList() {
  const [compliments, setCompliments] = useState<Compliment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const q = query(collection(db, 'compliments'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const complimentsData: Compliment[] = [];
      querySnapshot.forEach((doc) => {
        complimentsData.push({ id: doc.id, ...doc.data() } as Compliment);
      });
      setCompliments(complimentsData);
      setLoading(false);
      setError(null);
    }, (err) => {
      console.error("Error fetching compliments:", err);
      setError("Nu am putut încărca gândurile. Verifică conexiunea la internet și încearcă din nou.");
      setLoading(false);
      toast({
        variant: "destructive",
        title: "Eroare de conexiune",
        description: "Nu s-a putut stabili conexiunea cu baza de date.",
      });
    });

    return () => unsubscribe();
  }, [toast]);

  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="border-primary/10">
            <CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader>
            <CardContent><Skeleton className="h-10 w-full" /></CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
        <Alert variant="destructive">
            <WifiOff className="h-4 w-4" />
            <AlertTitle>Eroare de conexiune</AlertTitle>
            <AlertDescription>
                {error}
            </AlertDescription>
        </Alert>
    )
  }

  if (compliments.length === 0) {
    return (
        <div className="text-center py-10 border-2 border-dashed rounded-lg">
            <Heart className="mx-auto h-12 w-12 text-foreground/30" />
            <h3 className="mt-2 text-lg font-medium">Niciun gând încă</h3>
            <p className="mt-1 text-sm text-foreground/60">În curând, acest spațiu se va umple de dragoste.</p>
        </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {compliments.map((compliment) => (
        <ComplimentCard key={compliment.id} compliment={compliment} />
      ))}
    </div>
  );
}
