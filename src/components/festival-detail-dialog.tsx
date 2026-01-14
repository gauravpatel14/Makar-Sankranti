'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MappedFestival } from '@/lib/festivals';

interface FestivalDetailDialogProps {
  festival: MappedFestival;
  isOpen: boolean;
  onClose: () => void;
}

export function FestivalDetailDialog({ festival, isOpen, onClose }: FestivalDetailDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl md:max-w-2xl lg:max-w-4xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="font-headline text-3xl text-primary">{festival.name}</DialogTitle>
          <DialogDescription className="font-body text-lg pt-2">
            {festival.description}
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 min-h-0">
            <ScrollArea className="h-full pr-6">
                <div className="prose prose-lg max-w-none font-body text-foreground/90">
                    {festival.details.split('\\n').map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>
            </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
