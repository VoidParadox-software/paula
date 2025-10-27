'use client';

import { useState } from 'react';
import { summarizeCompliments } from '@/ai/flows/summarize-compliments';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Sparkles } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

export default function AiSummary() {
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    if (summary) return; // Don't regenerate if summary already exists for this session
    
    setLoading(true);
    setSummary('');

    try {
      const q = query(collection(db, 'compliments'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const compliments: string[] = [];
      querySnapshot.forEach((doc) => {
        compliments.push(doc.data().text);
      });

      if (compliments.length === 0) {
        toast({
          title: 'Nu există complimente',
          description: 'Mai întâi trebuie adăugate câteva gânduri frumoase.',
        });
        setIsOpen(false);
        setLoading(false);
        return;
      }

      const result = await summarizeCompliments({ compliments });
      setSummary(result.summary);
    } catch (error) {
      console.error('Error generating summary:', error);
      toast({
        variant: 'destructive',
        title: 'Eroare AI',
        description: 'Nu am putut genera sumarul. Te rog, încearcă mai târziu.',
      });
      setIsOpen(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" onClick={handleGenerateSummary}>
          <Sparkles className="mr-2 h-4 w-4" />
          Sumar AI
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Sumarul complimentelor</DialogTitle>
          <DialogDescription>
            O analiză AI a temelor și emoțiilor din toate gândurile trimise.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 min-h-[100px]">
          {loading && (
            <div className='space-y-2'>
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-3/4' />
            </div>
          )}
          {summary && <p className="text-sm text-foreground/80">{summary}</p>}
        </div>
      </DialogContent>
    </Dialog>
  );
}
