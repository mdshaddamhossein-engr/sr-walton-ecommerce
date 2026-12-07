import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingCart, UserRound, X, LogOut, MapPin, Refrigerator, Tv, Smartphone, Wind, House, CreditCard, Truck, ShieldCheck } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useShop } from '../context/ShopContext.jsx';
import FloatingCart from './FloatingCart.jsx';
import SupportChat from './SupportChat.jsx';

const departments = [
    { name: 'Televisions', slug: 'televisions', Icon: Tv },
    { name: 'Refrigerators', slug: 'refrigerators', Icon: Refrigerator },
    { name: 'Mobile phones', slug: 'mobile-phones', Icon: Smartphone },
    { name: 'Air conditioners', slug: 'air-conditioners', Icon: Wind },
    { name: 'Home appliances', slug: 'home-appliances', Icon: House },
];

function PaymentBrand({ type, name, className }) {
    const [logoFailed, setLogoFailed] = useState(false);
    const logos = {
        bkash: { src: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/BKash_Logo_%28bangla%29.svg', alt: 'bKash logo', imageClass: 'h-5 w-[58px]' },
        nagad: { src: 'https://i.ibb.co/zTZBnkSZ/1679248787-Nagad-Logo.png', alt: 'Nagad logo', imageClass: 'h-7 w-7 rounded-md' },
        rocket: { src: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Rocket_mobile_banking_logo.svg', alt: 'Rocket mobile banking logo', imageClass: 'h-7 w-11' },
        upay: { src: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Upay_logo.svg', alt: 'Upay logo', imageClass: 'h-7 w-6' },
    };
    const logo = logos[type];
    return <span className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-white px-2.5 py-2 text-xs font-black shadow-sm ${className}`}>
        {logoFailed ? <span>{name}</span> : <img src={logo.src} alt={logo.alt} loading="lazy" onError={() => setLogoFailed(true)} className={`shrink-0 object-contain ${logo.imageClass}`} />}
        {(type === 'nagad' || type === 'upay') && !logoFailed && <span>{name}</span>}
    </span>;
}

function StoreWordmark({ light = false }) {
    return <span className={`inline-flex items-center gap-2 font-black tracking-tight ${light ? 'text-white' : 'text-[#c8102e]'}`}><span className={`grid h-7 w-7 place-items-center rounded-lg text-[10px] font-black sm:h-8 sm:w-8 sm:text-[11px] ${light ? 'bg-white text-[#082e2a]' : 'bg-gradient-to-br from-[#f58220] to-[#ffc05e] text-white'}`}>SR</span><span>SR WALTON</span></span>;
}

export default function Layout() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [cartOpen, setCartOpen] = useState(false);
    const navigate = useNavigate();
    const { cart, wishlist, user, logout } = useShop();
    const submit = event => { event.preventDefault(); navigate(`/products?search=${encodeURIComponent(query)}`); setOpen(false); };
    const signOut = async () => { await logout(); navigate('/'); };
    const openCart = useCallback(() => setCartOpen(true), []);
    const closeCart = useCallback(() => setCartOpen(false), []);
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return <div className="min-h-screen bg-[#f8f7f4] text-[#17212b]">
        <div className="bg-[#082e2a] px-4 py-2 text-center text-xs font-semibold tracking-wide text-white">Walton appliances, delivered across Bangladesh · Cash on delivery available</div>
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
            <div className="mx-auto flex h-[76px] max-w-[1360px] items-center gap-4 px-5 md:gap-8 md:px-8 lg:px-10">
                <button className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
                <Link to="/" aria-label="SR Walton home" className="shrink-0 text-[16px] sm:text-[24px]"><StoreWordmark /></Link>
                <form onSubmit={submit} className="mx-auto hidden w-full max-w-[600px] items-center rounded-xl bg-[#f2f4f5] px-4 md:flex"><Search size={19} className="shrink-0 text-slate-500" /><input value={query} onChange={event => setQuery(event.target.value)} className="h-11 w-full bg-transparent px-3 outline-none" placeholder="Search Walton products" /></form>
                <nav className="ml-auto flex shrink-0 items-center gap-1 sm:gap-3">
                    <NavLink to={user ? '/profile' : '/login'} title={user ? 'My account' : 'Sign in'} aria-label={user ? 'My account' : 'Sign in'} className="grid h-10 w-10 place-items-center rounded-full hover:bg-slate-100"><UserRound size={22} /></NavLink>
                    {user && <Link to="/profile?tab=orders" title="My orders" aria-label="My orders" className="hidden h-10 w-10 place-items-center rounded-full hover:bg-slate-100 sm:grid"><MapPin size={21} /></Link>}
                    {user && ['admin', 'superAdmin'].includes(user.role) && <Link to="/admin" title="Admin" aria-label="Admin" className="hidden rounded-lg p-2 text-xs font-bold md:block">Admin</Link>}
                    <Link to={user ? '/profile?tab=wishlist' : '/login'} title="Wishlist" aria-label="Wishlist" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-slate-100"><Heart size={22} />{wishlist.length > 0 && <b className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-[#f58220] px-1 text-[9px] text-white">{wishlist.length}</b>}</Link>
                    <button onClick={openCart} title="Cart" aria-label={`Open cart, ${cartCount} items`} className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-slate-100"><ShoppingCart size={23} strokeWidth={2.1} /><b className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-[#f58220] px-1 text-[9px] text-white">{cartCount}</b></button>
                    {user && <button onClick={signOut} title="Sign out" aria-label="Sign out" className="hidden rounded-full p-2 hover:bg-slate-100 sm:block"><LogOut size={18} /></button>}
                </nav>
            </div>
            <form onSubmit={submit} className="flex items-center gap-2 border-t border-slate-100 px-5 py-2 md:hidden"><Search size={17} className="text-slate-500" /><input value={query} onChange={event => setQuery(event.target.value)} className="h-9 w-full bg-transparent text-sm outline-none" placeholder="Search Walton products" /></form>
            <nav aria-label="Shop by category" className="hidden border-t border-slate-100 bg-[#082e2a] text-white lg:block"><div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 overflow-x-auto px-10">{departments.map(({ name, slug }) => <Link key={slug} to={`/products?category=${slug}`} className="whitespace-nowrap px-2 py-3 text-sm font-semibold transition hover:text-[#ffb54a]">{name}</Link>)}<Link to="/products?sort=popular" className="whitespace-nowrap px-2 py-3 text-sm font-semibold transition hover:text-[#ffb54a]">Best sellers</Link><Link to="/products" className="whitespace-nowrap px-2 py-3 text-sm font-semibold transition hover:text-[#ffb54a]">All products</Link></div></nav>
            {open && <div className="border-t border-slate-100 bg-white px-5 py-3 lg:hidden"><nav className="grid grid-cols-2 gap-2">{departments.map(({ name, slug, Icon }) => <Link onClick={() => setOpen(false)} key={slug} to={`/products?category=${slug}`} className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm font-semibold"><Icon size={18} className="text-[#c8102e]" />{name}</Link>)}<Link onClick={() => setOpen(false)} to="/products" className="rounded-xl bg-slate-50 p-3 text-sm font-semibold">All products</Link>{user ? <><Link onClick={() => setOpen(false)} to="/profile?tab=orders" className="rounded-xl bg-slate-50 p-3 text-sm font-semibold">My orders</Link><Link onClick={() => setOpen(false)} to="/profile" className="rounded-xl bg-slate-50 p-3 text-sm font-semibold">My account</Link></> : <Link onClick={() => setOpen(false)} to="/login" className="rounded-xl bg-slate-50 p-3 text-sm font-semibold">Sign in / Create account</Link>}</nav></div>}
        </header>
        <Outlet />
        <footer className="mt-8 bg-[#082e2a] px-6 pb-5 pt-9 text-slate-200 md:px-10 md:pb-6 md:pt-10"><div className="mx-auto grid max-w-[1360px] gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-14">
            <div><Link to="/" aria-label="SR Walton home" className="inline-flex text-xl"><StoreWordmark light /></Link><p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">Trusted home appliances and technology for every home in Bangladesh.</p><div className="mt-5 flex items-center gap-2 text-sm"><Truck size={18} className="text-[#ffad43]" /> Delivery across Bangladesh</div><div className="mt-2 flex items-center gap-2 text-sm"><ShieldCheck size={18} className="text-[#ffad43]" /> Official Walton product support</div></div>
            <div><b className="text-white">Shop</b><ul className="mt-3 space-y-2 text-sm text-slate-300">{departments.map(item => <li key={item.slug}><Link className="hover:text-white" to={`/products?category=${item.slug}`}>{item.name}</Link></li>)}<li><Link className="hover:text-white" to="/products">All products</Link></li></ul></div>
            <div><b className="text-white">Customer care</b><ul className="mt-3 space-y-2 text-sm text-slate-300"><li><Link className="hover:text-white" to="/profile?tab=orders">Track an order</Link></li><li><Link className="hover:text-white" to="/profile?tab=addresses">Account and addresses</Link></li><li><Link className="hover:text-white" to="/profile?tab=wishlist">Wishlist</Link></li><li><Link className="hover:text-white" to="/products">Warranty and product details</Link></li></ul></div>
            <div><b className="text-white">Payment options</b><p className="mt-2 text-sm text-slate-300">Choose from the payment methods shown at checkout.</p><div className="mt-4 flex flex-wrap gap-2" aria-label="Payment method brands">
                <PaymentBrand type="bkash" name="bKash" className="text-[#b20d55]" />
                <PaymentBrand type="nagad" name="Nagad" className="text-[#e76825]" />
                <PaymentBrand type="rocket" name="Rocket" className="text-[#6c2c91]" />
                <PaymentBrand type="upay" name="Upay" className="text-[#334155]" />
                <span className="rounded-lg bg-white px-3 py-2 text-xs font-black italic tracking-wide text-[#1a1f71]">VISA</span>
                <span className="inline-flex items-center rounded-lg bg-white px-2.5 py-2"><span className="h-4 w-4 rounded-full bg-[#eb001b]" /><span className="-ml-1.5 h-4 w-4 rounded-full bg-[#f79e1b]/90" /><span className="sr-only">Mastercard</span></span>
                <span className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-2 text-[11px] font-bold text-white">Cash on Delivery</span>
            </div><p className="mt-2 text-[11px] text-slate-400">Online payment methods are shown when enabled. Cash on Delivery is currently available.</p></div>
        </div><div className="mx-auto mt-6 flex max-w-[1360px] flex-col gap-2 border-t border-white/15 pt-4 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:pr-20"><span>© {new Date().getFullYear()} Walton E-Commerce. All rights reserved.</span><span className="flex items-center gap-1.5"><CreditCard size={14} /> Secure checkout · Cash on Delivery</span><span className="sm:text-right">Designed, Developed &amp; Maintained by <b className="text-slate-200">SR StarSoft</b></span></div></footer>
        <FloatingCart open={cartOpen} onOpen={openCart} onClose={closeCart} />
        <SupportChat />
    </div>;
}
