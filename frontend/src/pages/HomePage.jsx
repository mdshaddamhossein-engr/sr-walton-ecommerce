import { useEffect, useState } from 'react';
import { ArrowRight, ShieldCheck, Truck, Wrench, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';
import ProductCard from '../components/ProductCard.jsx';
import ProductCarousel from '../components/ProductCarousel.jsx';
import { demoCategories, demoProducts } from '../data/demoProducts.js';

const categoryFallback = slug => slug === 'air-conditioners' ? '/walton-ac-placeholder.svg' : '/walton-product-placeholder.svg';

function ProductSection({ title, eyebrow, products, href = '/products', tone = 'plain' }) {
    if (!products.length) return null;
    return <section className={tone === 'soft' ? 'bg-[#f0efeb] px-5 py-10 md:px-8 md:py-12' : 'px-5 py-10 md:px-8 md:py-12'}><div className="mx-auto max-w-[1360px]"><div className="mb-6 flex items-end justify-between gap-4"><div><p className="text-sm font-bold text-[#c8102e]">{eyebrow}</p><h2 className="mt-1 text-2xl font-black tracking-tight md:text-3xl">{title}</h2></div><Link to={href} className="flex shrink-0 items-center gap-1 text-sm font-bold text-[#c8102e] hover:gap-2">View all <ArrowRight size={17} /></Link></div><div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{products.map(product => <ProductCard key={`${title}-${product._id}`} product={product} />)}</div></div></section>;
}

export default function HomePage() {
    const [products, setProducts] = useState(demoProducts);
    const [categories, setCategories] = useState(demoCategories);
    const [email, setEmail] = useState('');
    const [newsletterMessage, setNewsletterMessage] = useState('');
    useEffect(() => {
        Promise.allSettled([api.get('/products?limit=40&sort=popular'), api.get('/categories')]).then(([productResult, categoryResult]) => {
            if (productResult.status === 'fulfilled') setProducts(productResult.value.data.data.items.length ? productResult.value.data.data.items : demoProducts);
            if (categoryResult.status === 'fulfilled') setCategories(categoryResult.value.data.data.length ? categoryResult.value.data.data : demoCategories);
        });
    }, []);
    const subscribe = async event => {
        event.preventDefault(); setNewsletterMessage('');
        try { const response = await api.post('/newsletter/subscribe', { email }); setNewsletterMessage(response.data.message || 'You are subscribed.'); setEmail(''); }
        catch (error) { setNewsletterMessage(error.message); }
    };
    const getCategoryProducts = category => products.filter(product => (product.category?.slug || product.categorySlug) === category.slug).slice(0, 5);
    const fillFiveAcrossCategories = list => {
        const categoryOf = product => product.category?.slug || product.categorySlug || product._id;
        const firstPerCategory = list.filter((product, index) => list.findIndex(item => categoryOf(item) === categoryOf(product)) === index);
        return [...firstPerCategory, ...list.filter(product => !firstPerCategory.includes(product))].slice(0, 5);
    };
    const rankedProducts = [...products].sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
    const hasProductDates = products.some(product => product.createdAt);
    const arrivalsRanked = hasProductDates
        ? [...products].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        : [...products].reverse();
    const popularProducts = fillFiveAcrossCategories(rankedProducts);
    const newArrivalProducts = fillFiveAcrossCategories(arrivalsRanked);
    const featuredProducts = fillFiveAcrossCategories([...rankedProducts.filter(product => product.featured), ...rankedProducts]);
    const valueProducts = fillFiveAcrossCategories([...products].sort((a, b) => Number(a.discountPrice || a.price || 0) - Number(b.discountPrice || b.price || 0)));

    return <main>
        <section className="px-5 pb-8 pt-6 md:px-8 md:pb-12 md:pt-8"><div className="mx-auto grid max-w-[1360px] gap-4 lg:grid-cols-[1.8fr_1fr]">
            <div className="relative flex min-h-[330px] items-center overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#0a3338] via-[#0d4e4d] to-[#182b42] px-7 py-10 text-white shadow-xl shadow-emerald-950/10 sm:px-12 md:min-h-[410px]"><div className="relative z-10 max-w-2xl"><span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#ffcf85]"><Sparkles size={14} /> Walton home &amp; technology</span><h1 className="mt-5 text-4xl font-black leading-[1.08] sm:text-5xl md:text-6xl">A smarter home starts here.</h1><p className="mt-5 max-w-xl text-base leading-7 text-white/75 md:text-lg">Explore televisions, refrigerators, smartphones, air conditioners and everyday appliances, all in one place.</p><Link to="/products" className="mt-7 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#c8102e] to-[#f58220] px-6 py-3.5 font-extrabold text-white shadow-lg transition hover:brightness-105">Shop Walton products <ArrowRight size={18} /></Link></div><div className="pointer-events-none absolute -right-20 -top-20 h-[420px] w-[420px] rounded-full border-[70px] border-white/[0.045]" /><div className="pointer-events-none absolute -bottom-48 right-10 h-[420px] w-[420px] rounded-full border-[1px] border-white/10" /></div>
            <Link to="/products?category=air-conditioners" className="group relative min-h-[260px] overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#a90f2a] via-[#c8102e] to-[#653147] p-6 text-white shadow-xl shadow-rose-900/10 sm:min-h-[320px] sm:p-7 lg:min-h-0"><div className="pointer-events-none absolute right-5 top-5 grid h-[42%] w-[40%] place-items-center overflow-hidden rounded-2xl bg-white/95 p-3 shadow-xl sm:right-6 sm:top-6 sm:p-4"><img src={demoProducts.find(product => product.category.slug === 'air-conditioners')?.images?.[0]?.url} alt="Walton split air conditioner" className="h-full w-full object-contain transition duration-500 group-hover:scale-105" /></div><div className="relative z-10 flex h-full max-w-[58%] flex-col justify-end"><span className="text-xs font-bold uppercase tracking-[0.15em] text-white/75 sm:text-sm">Comfort for every season</span><h2 className="mt-2 text-2xl font-black leading-tight sm:text-3xl">Cooling that fits your home.</h2><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold sm:text-base">Explore Walton ACs <ArrowRight size={17} /></span></div><div className="pointer-events-none absolute -right-14 -bottom-28 h-64 w-64 rounded-full border-[34px] border-white/10 transition group-hover:scale-110" /></Link>
        </div></section>

        <section className="px-5 py-8 md:px-8 md:py-10"><div className="mx-auto max-w-[1360px]"><div className="mb-5 text-center"><p className="text-sm font-bold text-[#c8102e]">Find what you need</p><h2 className="mt-1 text-2xl font-black md:text-3xl">Shop by category</h2></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-5">{categories.map(category => <Link key={category._id} to={`/products?category=${category.slug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-center transition hover:-translate-y-1 hover:border-[#f58220]/60 hover:shadow-lg"><div className="aspect-[1.4/1] overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 p-3"><img src={category.image?.url || categoryFallback(category.slug)} onError={event => { event.currentTarget.src = categoryFallback(category.slug); }} alt={category.name} loading="lazy" className="h-full w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105" /></div><h3 className="px-2 py-3 text-sm font-extrabold sm:text-base">{category.name}</h3></Link>)}</div></div></section>

        <ProductSection eyebrow="Customer favourites" title="Top selling products" products={popularProducts} href="/products?sort=popular" />
        <ProductSection eyebrow="Just added to the collection" title="New arrivals" products={newArrivalProducts} href="/products?sort=-createdAt" tone="soft" />
        <ProductSection eyebrow="Chosen across every category" title="Walton favourites" products={featuredProducts} href="/products?sort=popular" />
        <ProductSection eyebrow="Great picks for your budget" title="Best value for your home" products={valueProducts} href="/products?sort=price" tone="soft" />
        <ProductCarousel eyebrow="Keep browsing the collection" title="Explore the Walton range" products={products} href="/products" autoPlay />

        <section className="px-5 py-5 md:px-8 md:py-8"><div className="mx-auto grid max-w-[1360px] gap-4 md:grid-cols-2">
            <Link to="/products?category=televisions" className="group relative flex min-h-56 items-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#182238] to-[#364c6a] p-5 text-white shadow-lg sm:p-8"><div className="relative z-10 w-[57%] pr-2 sm:pr-4"><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#ffbd62] sm:text-xs sm:tracking-[0.17em]">Walton entertainment</p><h2 className="mt-2 text-xl font-black leading-tight sm:text-2xl">A better view for every room.</h2><span className="mt-3 inline-flex items-center gap-2 text-sm font-bold">Shop televisions <ArrowRight size={16} /></span></div><span className="absolute inset-y-3 right-3 flex w-[39%] items-center justify-center overflow-hidden rounded-2xl bg-white shadow-xl sm:inset-y-4 sm:right-4"><img src={demoProducts.find(product => product.category.slug === 'televisions')?.images?.[0]?.url} onError={event => { event.currentTarget.src = '/walton-product-placeholder.svg'; }} alt="Walton smart television" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></span></Link>
            <Link to="/products?category=refrigerators" className="group relative flex min-h-56 items-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#536d69] to-[#90a59e] p-5 text-white shadow-lg sm:p-8"><div className="relative z-10 w-[57%] pr-2 sm:pr-4"><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/75 sm:text-xs sm:tracking-[0.17em]">Made for everyday living</p><h2 className="mt-2 text-xl font-black leading-tight sm:text-2xl">Keep freshness closer.</h2><span className="mt-3 inline-flex items-center gap-2 text-sm font-bold">Shop refrigerators <ArrowRight size={16} /></span></div><span className="absolute inset-y-3 right-3 flex w-[39%] items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-xl sm:inset-y-4 sm:right-4 sm:p-3"><img src="https://waltonbd.com/image/catalog/refrigerator-and-freezer/direct-cool-refrigerator/wfc-3f5-gdel-xx/i5.jpg" onError={event => { event.currentTarget.src = '/walton-product-placeholder.svg'; }} alt="Walton glass-door refrigerator" className="h-full w-full object-contain transition duration-500 group-hover:scale-105" /></span></Link>
        </div></section>

        {categories.filter(category => getCategoryProducts(category).length >= 5).map((category, index) => <ProductSection key={category._id} eyebrow="Walton collection" title={category.name} products={getCategoryProducts(category)} href={`/products?category=${category.slug}`} tone={index % 2 ? 'soft' : 'plain'} />)}

        <section className="px-5 py-10 md:px-8 md:py-14"><div className="mx-auto max-w-[1360px] rounded-[1.75rem] bg-[#082e2a] px-6 py-9 text-white md:px-10"><div className="grid gap-7 sm:grid-cols-3"><div className="flex gap-4"><Truck className="shrink-0 text-[#ffad43]" /><div><b>Delivery across Bangladesh</b><p className="mt-1 text-sm text-white/65">Delivery details shown before you order.</p></div></div><div className="flex gap-4"><ShieldCheck className="shrink-0 text-[#ffad43]" /><div><b>Cash on delivery</b><p className="mt-1 text-sm text-white/65">Pay when your order arrives.</p></div></div><div className="flex gap-4"><Wrench className="shrink-0 text-[#ffad43]" /><div><b>Walton product support</b><p className="mt-1 text-sm text-white/65">Warranty and product details on each item.</p></div></div></div></div></section>

        <section className="px-5 py-12 md:px-8 md:py-16"><div className="mx-auto grid max-w-[1360px] gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-sm font-bold text-[#c8102e]">Good to know</p><h2 className="mt-1 text-3xl font-black">Frequently asked questions</h2><p className="mt-3 leading-7 text-slate-500">Quick answers about shopping, delivery and your Walton account.</p></div><div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">{[['How do I place an order?', 'Add a product to your cart, enter your delivery details and confirm your order with Cash on Delivery.'], ['Where can I check my order status?', 'Sign in and open My orders to view your order and its latest status.'], ['How is the delivery fee calculated?', 'The checkout summary shows the configured delivery fee for your district before you place the order.'], ['Where do I find product warranty details?', 'Open a product page and check its warranty information when supplied.']].map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">{question}<span className="text-xl text-[#f58220] transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">{answer}</p></details>)}</div></div></section>

        <section className="px-5 pb-14 md:px-8"><div className="mx-auto grid max-w-[1360px] items-center gap-7 rounded-[1.75rem] bg-[#fff0df] p-7 md:p-10 lg:grid-cols-[1fr_auto]"><div><div className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.16em] text-[#c8102e]"><Mail size={17} /> Walton updates</div><h2 className="mt-3 text-2xl font-black md:text-3xl">Get product and store updates</h2><p className="mt-2 text-sm text-slate-600">Join the newsletter for announcements and updates.</p></div><div className="w-full lg:w-[480px]"><form onSubmit={subscribe} className="flex w-full flex-col gap-2 sm:flex-row"><input required type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="Email address" aria-label="Email address" className="h-12 min-w-0 flex-1 rounded-full border border-slate-200 bg-white px-5 outline-none focus:ring-2 focus:ring-[#f58220]" /><button className="h-12 rounded-full bg-[#c8102e] px-6 font-bold text-white hover:bg-[#a80d25]">Subscribe</button></form>{newsletterMessage && <p role="status" className="mt-2 text-sm">{newsletterMessage}</p>}</div></div></section>
    </main>;
}
