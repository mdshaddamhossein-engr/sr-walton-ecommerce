import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard.jsx';

export default function ProductCarousel({
    products = [],
    title = 'Explore Walton products',
    eyebrow = 'Find your next favourite',
    href = '/products',
    autoPlay = true,
}) {
    const railRef = useRef(null);
    const [paused, setPaused] = useState(!autoPlay);
    const [interactionPaused, setInteractionPaused] = useState(false);

    useEffect(() => {
        if (!autoPlay || paused || interactionPaused || products.length < 2) return undefined;
        const rail = railRef.current;
        if (!rail) return undefined;
        const timer = window.setInterval(() => {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const card = rail.querySelector('[data-carousel-card]');
            const step = card ? card.getBoundingClientRect().width + 16 : rail.clientWidth * 0.8;
            const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - step / 2;
            rail.scrollTo({ left: atEnd ? 0 : rail.scrollLeft + step, behavior: 'smooth' });
        }, 3600);
        return () => window.clearInterval(timer);
    }, [autoPlay, interactionPaused, paused, products.length]);

    if (!products.length) return null;

    const move = direction => {
        const rail = railRef.current;
        if (!rail) return;
        const card = rail.querySelector('[data-carousel-card]');
        const step = card ? card.getBoundingClientRect().width + 16 : rail.clientWidth * 0.8;
        rail.scrollBy({ left: direction * step, behavior: 'smooth' });
    };

    return <section className="bg-white px-5 py-10 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1360px]">
            <div className="mb-6 flex items-end justify-between gap-4">
                <div><p className="text-sm font-bold text-[#c8102e]">{eyebrow}</p><h2 className="mt-1 text-2xl font-black tracking-tight md:text-3xl">{title}</h2></div>
                <div className="flex items-center gap-2">
                    <Link to={href} className="mr-1 hidden text-sm font-bold text-[#c8102e] hover:underline sm:block">View all</Link>
                    {autoPlay && <button onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play product slider' : 'Pause product slider'} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-orange-200 hover:text-[#c8102e]">{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
                    <button onClick={() => move(-1)} aria-label="Previous products" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-orange-200 hover:text-[#c8102e]"><ArrowLeft size={17} /></button>
                    <button onClick={() => move(1)} aria-label="Next products" className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-white transition hover:bg-[#c8102e]"><ArrowRight size={17} /></button>
                </div>
            </div>
            <div ref={railRef} onPointerEnter={() => setInteractionPaused(true)} onPointerLeave={() => setInteractionPaused(false)} onFocusCapture={() => setInteractionPaused(true)} onBlurCapture={() => setInteractionPaused(false)} className="product-carousel-rail flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3">
                {products.map(product => <div key={`${title}-${product._id}`} data-carousel-card className="w-[76%] shrink-0 snap-start sm:w-[45%] md:w-[31%] lg:w-[24%] xl:w-[23%]"><ProductCard product={product} /></div>)}
            </div>
            <Link to={href} className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#c8102e] sm:hidden">View all products <ArrowRight size={16} /></Link>
        </div>
    </section>;
}
