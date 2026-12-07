import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { useShop } from '../context/ShopContext.jsx';

const money = value => `\u09F3${Number(value || 0).toLocaleString('en-BD')}`;
const keyFor = item => `${item.product}:${item.variantId || ''}`;

export default function CartPage() {
    const { cart, updateQuantity, removeFromCart } = useShop();
    const navigate = useNavigate();
    const subtotal = cart.reduce((sum, item) => sum + Number(item.price || 0) * item.quantity, 0);

    if (!cart.length) return <main className="mx-auto max-w-3xl px-5 py-20 text-center sm:py-28">
        <span className="mx-auto grid h-24 w-24 place-items-center rounded-[2rem] bg-gradient-to-br from-rose-100 to-orange-100 text-[#c8102e]"><ShoppingBag size={40} /></span>
        <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-[#c8102e]">Walton store</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Your cart is waiting</h1>
        <p className="mx-auto mt-3 max-w-md leading-7 text-slate-500">Explore our televisions, appliances and everyday essentials to find something for your home.</p>
        <Link to="/products" className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c8102e] to-[#e45a35] px-7 py-3.5 font-extrabold text-white shadow-lg shadow-rose-900/15 transition hover:-translate-y-0.5">Explore products <ArrowRight size={17} /></Link>
    </main>;

    return <main className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-xs font-black uppercase tracking-[0.18em] text-[#c8102e]">Your selection</p><h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">Shopping cart</h1><p className="mt-2 text-sm text-slate-500">{cart.reduce((sum, item) => sum + item.quantity, 0)} items ready for checkout</p></div>
            <Link to="/products" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-orange-200 hover:text-[#c8102e]">Continue shopping <ArrowRight size={16} /></Link>
        </div>

        <div className="mb-7 grid grid-cols-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {[['01', 'Cart', true], ['02', 'Delivery', false], ['03', 'Confirmation', false]].map(([number, label, active]) => <div key={number} className={`flex items-center gap-3 px-3 py-4 sm:px-6 ${active ? 'bg-gradient-to-r from-rose-50 to-orange-50' : ''}`}><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-black ${active ? 'bg-[#c8102e] text-white' : 'bg-slate-100 text-slate-400'}`}>{number}</span><span className={`hidden text-sm font-bold sm:block ${active ? 'text-[#9d1028]' : 'text-slate-400'}`}>{label}</span></div>)}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
            <section aria-label="Cart items" className="space-y-4">
                {cart.map(item => <article key={keyFor(item)} className="group flex gap-4 rounded-3xl border border-slate-200/80 bg-white p-3 shadow-[0_8px_28px_rgba(15,23,42,0.04)] transition hover:shadow-md sm:gap-5 sm:p-5">
                    <div className="grid h-28 w-28 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 sm:h-36 sm:w-36"><img src={item.image || '/walton-product-placeholder.svg'} onError={event => { event.currentTarget.src = '/walton-product-placeholder.svg'; }} alt={item.name} className="h-full w-full object-contain p-2 mix-blend-multiply" /></div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                        <div className="flex justify-between gap-3"><div className="min-w-0"><p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#c8102e]">Walton appliance</p><h2 className="mt-1 line-clamp-2 text-sm font-extrabold leading-6 text-slate-900 sm:text-base">{item.name}</h2>{item.variantLabel && <p className="mt-1 text-xs text-slate-500">{item.variantLabel}</p>}<p className="mt-1 text-xs font-semibold text-emerald-700">Added to your cart</p></div><button onClick={() => removeFromCart(item.product, item.variantId || null)} aria-label={`Remove ${item.name}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-slate-400 transition hover:bg-rose-50 hover:text-[#c8102e]"><Trash2 size={17} /></button></div>
                        <div className="mt-3 flex flex-wrap items-end justify-between gap-3"><div className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-1"><button onClick={() => updateQuantity(item.product, item.quantity - 1, item.variantId || null)} className="grid h-7 w-7 place-items-center rounded-full hover:bg-white" aria-label="Decrease quantity"><Minus size={14} /></button><span className="min-w-8 text-center text-sm font-extrabold">{item.quantity}</span><button onClick={() => updateQuantity(item.product, item.quantity + 1, item.variantId || null)} className="grid h-7 w-7 place-items-center rounded-full hover:bg-white" aria-label="Increase quantity"><Plus size={14} /></button></div><div className="text-right"><p className="text-[11px] text-slate-400">{money(item.price)} each</p><b className="text-lg font-black tracking-tight">{money(item.price * item.quantity)}</b></div></div>
                    </div>
                </article>)}
                <div className="grid gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 sm:grid-cols-2 sm:p-5"><div className="flex gap-3"><Truck size={19} className="mt-0.5 shrink-0 text-emerald-700" /><p className="text-xs leading-5 text-emerald-900"><b className="block text-sm">Delivery across Bangladesh</b>Delivery charge is calculated at checkout.</p></div><div className="flex gap-3"><BadgeCheck size={19} className="mt-0.5 shrink-0 text-emerald-700" /><p className="text-xs leading-5 text-emerald-900"><b className="block text-sm">Walton product support</b>Review product details and warranty before ordering.</p></div></div>
            </section>

            <aside className="sticky top-40 rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_12px_36px_rgba(15,23,42,0.08)] sm:p-6">
                <div className="flex items-center justify-between"><h2 className="text-xl font-black">Order summary</h2><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{cart.length} products</span></div>
                <div className="mt-6 space-y-3 border-b border-dashed border-slate-200 pb-5 text-sm"><div className="flex justify-between text-slate-500"><span>Subtotal</span><span className="font-bold text-slate-800">{money(subtotal)}</span></div><div className="flex justify-between text-slate-500"><span>Delivery</span><span>At checkout</span></div></div>
                <div className="mt-5 flex items-end justify-between"><span className="text-sm font-bold text-slate-600">Estimated total</span><b className="text-2xl font-black tracking-tight">{money(subtotal)}</b></div>
                <p className="mt-1 text-right text-[11px] text-slate-400">Delivery fee will be added at checkout.</p>
                <button onClick={() => navigate('/checkout')} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#c8102e] via-[#d72c31] to-[#e45a35] py-4 font-extrabold text-white shadow-lg shadow-rose-900/15 transition hover:-translate-y-0.5">Continue to checkout <ArrowRight size={17} /></button>
                <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-slate-500"><ShieldCheck size={15} className="text-emerald-600" /> Secure order details</div>
                <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-500"><span className="font-black text-[#c8102e]">COD</span> Cash on Delivery available</div>
            </aside>
        </div>
    </main>;
}
