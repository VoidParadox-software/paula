'use client';

import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';
import { FirebaseError } from 'firebase/app';

export default function ComplimentForm({ onComplimentAdded }: { onComplimentAdded: () => void }) {
  const [compliment, setCompliment] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!compliment.trim()) return;
    setLoading(true);

    try {
      await addDoc(collection(db, 'compliments'), {
        text: compliment,
        createdAt: serverTimestamp(),
        response: null,
      });
      setCompliment('');
      toast({
        title: 'Succes!',
        description: 'Gândul tău a fost trimis cu dragoste.',
      });
      if (onComplimentAdded) {
        onComplimentAdded();
      }
    } catch (error) {
      console.error('Error adding compliment:', error);
      let description = 'Ceva nu a funcționat. Te rog, încearcă din nou.';
      if (error instanceof FirebaseError) {
        if (error.code === 'unavailable') {
          description = 'Nu se poate conecta la baza de date. Verifică conexiunea la internet.';
        }
      }
      toast({
        variant: 'destructive',
        title: 'Oh, nu!',
        description: description,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-xl mx-auto shadow-md border-primary/20">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="Scrie aici un gând frumos..."
            value={compliment}
            onChange={(e) => setCompliment(e.target.value)}
            rows={4}
            required
            className="text-base"
          />
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Se trimite...' : 'Trimite complimentul'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
