import { KiteIcon } from "./icons/kite-icon";

export function UttarayanKiteAnimation() {
    return (
        <div className="absolute inset-0 overflow-hidden">
            <KiteIcon className="absolute h-16 w-16 text-primary/50 opacity-50 animate-fly-kite-1" />
            <KiteIcon className="absolute h-12 w-12 text-accent/50 opacity-50 animate-fly-kite-2" />
            <KiteIcon className="absolute h-20 w-20 text-white/50 opacity-50 animate-fly-kite-3" />
        </div>
    );
}
