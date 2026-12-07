import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, Heart, Minus, Plus, ShieldCheck, ShoppingCart, Star, Truck, X, ZoomIn } from 'lucide-react';
import { api } from '../services/api.js';
import { useShop } from '../context/ShopContext.jsx';
import { demoProducts } from '../data/demoProducts.js';
import ProductCarousel from '../components/ProductCarousel.jsx';

const money = value => `\u09F3${Number(value || 0).toLocaleString('en-BD')}`;
const variantLabel = variant => [variant.color, variant.size, ...Object.values(variant.attributes || {})].filter(Boolean).join(' / ');

export default function ProductDetailPage() {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [quantity, setQuantity] = useState(1);
    const [variantId, setVariantId] = useState('');
    const [imageIndex, setImageIndex] = useState(0);
    const [showZoom, setShowZoom] = useState(false);
    const [hoverZoom, setHoverZoom] = useState(false);
    const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
    const [error, setError] = useState('');
    const [reviewMessage, setReviewMessage] = useState('');
    const { addToCart, toggleWishlist, wishlist, user } = useShop();
    const navigate = useNavigate();

    useEffect(() => {
        let active = true;
        setProduct(null); setReviews([]); setRelatedProducts([]); setError(''); setVariantId(''); setQuantity(1); setImageIndex(0); setShowZoom(false); setHoverZoom(false); setZoomOrigin({ x: 50, y: 50 });
        api.get(`/products/${slug}`).then(response => {
            if (!active) return;
            setProduct(response.data.data.product);
            setReviews(response.data.data.reviews || []);
        }).catch(err => {
            if (!active) return;
            const demoProduct = demoProducts.find(item => item.slug === slug);
            if (demoProduct) setProduct(demoProduct);
            else setError(err.message || 'We could not find this product.');
        });
        return () => { active = false; };
    }, [slug]);

    useEffect(() => {
        if (!product) return undefined;
        let active = true;
        const categorySlug = product.category?.slug || product.categorySlug;
        const demoRelated = demoProducts.filter(item => item._id !== product._id && item.category?.slug === categorySlug);
        if (String(product._id).startsWith('demo-') || !categorySlug) {
            setRelatedProducts(demoRelated);
            return undefined;
        }
        api.get('/products', { params: { category: categorySlug, limit: 8, sort: '-soldCount' } }).then(response => {
            if (!active) return;
            const items = response.data.data.items.filter(item => item._id !== product._id);
            setRelatedProducts(items.length ? items : demoRelated);
        }).catch(() => { if (active) setRelatedProducts(demoRelated); });
        return () => { active = false; };
    }, [product?._id, product?.category?.slug, product?.categorySlug]);

    useEffect(() => {
        if (!showZoom) return undefined;
        const closeOnEscape = event => { if (event.key === 'Escape') setShowZoom(false); };
        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [showZoom]);

    if (error && !product) return <main className="mx-auto max-w-3xl px-6 py-24 text-center"><h1 className="text-3xl font-black">Product unavailable</h1><p className="mt-3 text-slate-500">{error}</p><Link to="/products" className="mt-6 inline-flex rounded-full bg-[#c8102e] px-6 py-3 font-bold text-white">Browse products</Link></main>;
    if (!product) return <main className="mx-auto max-w-[1360px] px-6 py-10 md:px-8 lg:px-10"><div className="h-[560px] animate-pulse rounded-3xl bg-slate-200" /></main>;

    const variants = (product.variants || []).filter(variant => variant.isActive !== false);
    const selectedVariant = variants.find(variant => variant._id === variantId) || (variants.length === 1 ? variants[0] : null);
    const images = product.images?.filter(image => image?.url)?.length ? product.images.filter(image => image?.url) : [{ url: product.category?.slug === 'air-conditioners' ? '/walton-ac-placeholder.svg' : '/walton-product-placeholder.svg', alt: product.name }];
    const activeImage = images[Math.min(imageIndex, images.length - 1)];
    const liked = wishlist.some(item => item._id === product._id);
    const productPrice = product.discountPrice && product.discountPrice < product.price ? product.discountPrice : product.price;
    const variantPrices = variants.map(variant => Number(variant.price)).filter(value => value > 0);
    const price = selectedVariant?.price ?? (variants.length && variantPrices.length ? Math.min(...variantPrices) : productPrice);
    const stock = selectedVariant ? selectedVariant.stock : variants.length ? 0 : product.stock;
    const demoRating = String(product._id).startsWith('demo-');
    const rating = Number(product.averageRating) > 0 ? Number(product.averageRating) : demoRating ? 4.8 : 0;
    const ratingCount = Number(product.reviewCount) > 0 ? Number(product.reviewCount) : demoRating ? 126 : 0;
    const fallbackImage = product.category?.slug === 'air-conditioners' ? '/walton-ac-placeholder.svg' : '/walton-product-placeholder.svg';

    const submitReview = async event => {
        event.preventDefault(); setReviewMessage(''); setError('');
        const form = new FormData(event.currentTarget);
        const formElement = event.currentTarget;
        try { await api.post(`/products/${product._id}/reviews`, { rating: Number(form.get('rating')), title: form.get('title'), comment: form.get('comment') }); setReviewMessage('Review submitted for admin approval.'); formElement.reset(); }
        catch (err) { setError(err.message); }
    };

    return <main className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6 lg:px-10 lg:py-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500"><Link to="/products" className="inline-flex items-center gap-2 transition hover:text-[#c8102e]"><ArrowLeft size={15} /> Products</Link><span>/</span><span className="text-slate-800">{product.name}</span></nav>

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            <section aria-label="Product images" className="min-w-0">
                <div className="group relative aspect-square overflow-hidden rounded-[2rem] border border-slate-200/70 bg-gradient-to-br from-white via-slate-50 to-slate-100 p-5 shadow-[0_14px_45px_rgba(15,23,42,0.08)] sm:p-8" onMouseEnter={() => setHoverZoom(true)} onMouseLeave={() => setHoverZoom(false)} onMouseMove={event => { const rect = event.currentTarget.getBoundingClientRect(); setZoomOrigin({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 }); }}>
                    <img src={activeImage?.url || fallbackImage} onError={event => { event.currentTarget.src = fallbackImage; }} alt={activeImage?.alt || product.name} style={{ transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%` }} className={`h-full w-full cursor-zoom-in object-contain mix-blend-multiply transition-transform duration-200 ease-out ${hoverZoom ? 'scale-[2.2] cursor-zoom-out' : 'scale-100'}`} onClick={() => setShowZoom(true)} />
                    <button onClick={() => setShowZoom(true)} aria-label="Zoom product image" className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/95 px-4 py-2.5 text-xs font-bold text-slate-700 shadow-lg transition hover:text-[#c8102e]"><ZoomIn size={16} /> Zoom image</button>
                    {product.featured && <span className="absolute left-5 top-5 rounded-full bg-gradient-to-r from-[#c8102e] to-[#e45a35] px-3 py-1.5 text-[11px] font-black uppercase tracking-wide text-white shadow">Walton pick</span>}
                </div>
                <div className="mt-4 flex gap-3 overflow-x-auto pb-1" aria-label="Choose product image">
                    {images.map((image, index) => <button key={`${image.url}-${index}`} onClick={() => setImageIndex(index)} aria-label={`Show product image ${index + 1}`} aria-pressed={imageIndex === index} className={`grid h-[76px] w-[76px] shrink-0 place-items-center overflow-hidden rounded-2xl border-2 bg-gradient-to-br from-white to-slate-100 p-2 transition ${imageIndex === index ? 'border-[#c8102e] shadow-md shadow-rose-900/10' : 'border-slate-200 hover:border-slate-400'}`}><img src={image.url} onError={event => { event.currentTarget.src = fallbackImage; }} alt="" className="h-full w-full object-contain mix-blend-multiply" /></button>)}
                    {images.length === 1 && <span className="self-center text-xs text-slate-400">Product photo</span>}
                </div>
            </section>

            <section className="rounded-[2rem] border border-slate-200/70 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.055)] sm:p-7 lg:p-8">
                <p className="text-xs font-black uppercase tracking-[0.19em] text-[#c8102e]">{product.brand || 'Walton'}{product.sku ? ` · ${product.sku}` : ''}</p>
                <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl">{product.name}</h1>
                <div className="mt-4 flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-sm"><Star size={16} fill="#f59e0b" className="text-amber-500" /><b>{rating ? rating.toFixed(1) : 'New'}</b></span><span className="text-sm text-slate-500">{ratingCount ? `${ratingCount} customer ratings` : 'Be the first to rate this product'}</span></div>
                <div className="mt-6 flex flex-wrap items-baseline gap-3"><b className="text-3xl font-black tracking-tight">{variants.length > 1 && !selectedVariant ? 'From ' : ''}{money(price)}</b>{productPrice < product.price && !variants.length && <span className="text-lg text-slate-400 line-through">{money(product.price)}</span>}{productPrice < product.price && !variants.length && <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-extrabold text-[#c8102e]">Special price</span>}</div>
                {variants.length > 0 && <label className="mt-6 block text-sm font-bold">{variants.length === 1 ? 'Selected option' : 'Choose an option'}<select value={selectedVariant?._id || variantId} onChange={event => setVariantId(event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-[#f58220]"><option value="">Select product option</option>{variants.map(variant => <option key={variant._id} value={variant._id} disabled={variant.stock < 1}>{variantLabel(variant) || variant.sku} · {variant.price != null ? `${money(variant.price)} · ` : ''}{variant.stock ? `${variant.stock} available` : 'Out of stock'}</option>)}</select>{variants.length > 1 && !selectedVariant && <span className="mt-2 block text-xs font-normal text-slate-500">Select an available option to see its price and add it to your cart.</span>}</label>}
                <p className="mt-5 leading-7 text-slate-600">{product.description}</p>
                {product.warranty && <p className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-900"><ShieldCheck size={18} className="shrink-0" /><span><b>Warranty:</b> {product.warranty}</span></p>}
                {product.specifications && <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">{Object.entries(product.specifications).map(([key, value]) => <div key={key} className="rounded-xl bg-slate-50 p-3"><dt className="text-slate-500">{key}</dt><dd className="mt-1 font-bold">{String(value)}</dd></div>)}</dl>}
                <p className={`mt-4 text-sm font-semibold ${stock ? 'text-emerald-700' : 'text-rose-700'}`}>{stock ? `${stock} in stock` : variants.length && !selectedVariant ? 'Choose an option to check availability' : 'Currently out of stock'}</p>
                <div className="mt-5 flex flex-wrap gap-2.5"><div className="flex h-12 items-center rounded-full border border-slate-200 bg-slate-50 px-2"><button onClick={() => setQuantity(value => Math.max(1, value - 1))} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white" aria-label="Decrease quantity"><Minus size={15} /></button><span className="w-7 text-center font-bold">{quantity}</span><button onClick={() => setQuantity(value => Math.min(20, value + 1))} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white" aria-label="Increase quantity"><Plus size={15} /></button></div><button disabled={!stock || (variants.length > 0 && !selectedVariant)} onClick={() => addToCart(product, quantity, selectedVariant?._id || null)} className="flex h-12 min-w-40 flex-1 items-center justify-center gap-2 rounded-full border-2 border-[#c8102e] px-5 font-bold text-[#c8102e] transition hover:bg-rose-50 disabled:opacity-40"><ShoppingCart size={18} /> Add to cart</button><button disabled={!stock || (variants.length > 0 && !selectedVariant)} onClick={() => { addToCart(product, quantity, selectedVariant?._id || null); navigate('/checkout'); }} className="h-12 min-w-32 flex-1 rounded-full bg-gradient-to-r from-[#c8102e] to-[#e45a35] px-5 font-bold text-white shadow-md transition hover:brightness-95 disabled:opacity-40">Buy now</button><button onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist" className={`grid h-12 w-12 place-items-center rounded-full border border-slate-200 bg-white transition hover:border-rose-200 hover:text-rose-500 ${liked ? 'border-rose-200 text-rose-500' : ''}`}><Heart fill={liked ? 'currentColor' : 'none'} /></button></div>
                <div className="mt-6 grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2"><p className="flex items-center gap-2 text-xs text-slate-500"><Truck size={17} className="shrink-0 text-[#f58220]" /> Delivery charge at checkout</p><p className="flex items-center gap-2 text-xs text-slate-500"><BadgeCheck size={17} className="shrink-0 text-emerald-600" /> Walton product support</p></div>
            </section>
        </div>

        {relatedProducts.length > 0 && <div className="mt-10 overflow-hidden rounded-[2rem] bg-slate-50"><ProductCarousel products={relatedProducts} title="You may also like" eyebrow="Similar picks from this category" href={`/products?category=${product.category?.slug || product.categorySlug || ''}`} autoPlay={false} /></div>}

        <section className="mt-12 grid gap-7 border-t border-slate-200 pt-9 lg:grid-cols-[1fr_0.9fr]">
            <div><h2 className="text-2xl font-black">Customer reviews</h2>{reviews.length ? reviews.map(review => <article key={review._id} className="mt-4 rounded-2xl border border-slate-100 bg-white p-4"><div className="flex items-center gap-2"><span className="text-amber-500">{'★'.repeat(review.rating)}<span className="text-slate-200">{'★'.repeat(5 - review.rating)}</span></span><b>{review.user?.name || 'Verified customer'}</b></div><p className="mt-2 text-slate-600">{review.comment}</p></article>) : <p className="mt-3 text-slate-500">No approved customer reviews yet.</p>}</div>
            <div><h2 className="text-2xl font-black">Write a review</h2>{user ? <form onSubmit={submitReview} className="mt-4 grid gap-3 rounded-2xl border border-slate-100 bg-white p-5"><select name="rating" required className="h-11 rounded-xl border border-slate-200 px-3"><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option></select><input name="title" maxLength="120" placeholder="Review title (optional)" className="rounded-xl border border-slate-200 p-3" /><textarea name="comment" required minLength="3" maxLength="2000" placeholder="Share your experience after delivery" className="min-h-24 rounded-xl border border-slate-200 p-3" /><button className="rounded-full bg-slate-950 py-3 font-bold text-white">Submit review</button>{reviewMessage && <p role="status" className="text-sm text-emerald-700">{reviewMessage}</p>}</form> : <p className="mt-3 text-slate-500"><Link to="/login" className="font-bold text-slate-900">Sign in</Link> and receive an order to review this item.</p>}{error && <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p>}</div>
        </section>

        {showZoom && <div role="dialog" aria-modal="true" aria-label={`Zoomed image of ${product.name}`} onClick={() => setShowZoom(false)} className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/90 p-4 backdrop-blur-sm"><button onClick={() => setShowZoom(false)} aria-label="Close zoomed image" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-slate-900 shadow-xl"><X size={22} /></button><img src={activeImage?.url || fallbackImage} onError={event => { event.currentTarget.src = fallbackImage; }} alt={activeImage?.alt || product.name} onClick={event => event.stopPropagation()} className="max-h-[88vh] max-w-[92vw] rounded-2xl bg-white object-contain p-3 shadow-2xl" /></div>}
    </main>;
}
