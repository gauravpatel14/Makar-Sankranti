"use client";

import { useActionState, useState } from 'react';
import { getLohriTraditionInfoAction, type LohriTraditionState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { LoaderCircle, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState: LohriTraditionState = {
  traditionInfo: null,
  error: null,
};

export function LohriAiAssistant() {
  const [state, formAction, isPending] = useActionState(getLohriTraditionInfoAction, initialState);
  const { toast } = useToast();
  const [query, setQuery] = useState('');

  if (state.error) {
    toast({
      variant: "destructive",
      title: "AI Assistant Error",
      description: state.error,
    });
  }

  return (
    <div className="space-y-4 rounded-lg bg-black/50 p-4 backdrop-blur-sm">
      <h3 className="text-sm font-semibold text-white/90 flex items-center gap-2">
        <Wand2 className="h-4 w-4 text-primary" />
        Ask about Lohri Traditions
      </h3>
      <form
        action={formAction}
        onSubmit={(e) => {
          if (!query) {
            e.preventDefault();
            toast({ variant: 'destructive', title: 'Please enter a question.' });
          } else {
            formAction(new FormData(e.currentTarget));
          }
        }}
        className="flex gap-2"
      >
        <Input
          name="query"
          type="text"
          placeholder="e.g., about the bonfire"
          className="bg-white/10 text-white placeholder:text-white/50 border-white/20 focus-visible:ring-primary"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button type="submit" variant="default" size="icon" disabled={isPending}>
          {isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
        </Button>
      </form>
      {state.traditionInfo && (
        <Alert className="bg-primary/10 border-primary/30 text-white">
          <AlertTitle className="font-bold text-primary">Tradition Insight</AlertTitle>
          <AlertDescription className="text-white/90">{state.traditionInfo}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
