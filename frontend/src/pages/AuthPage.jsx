import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react';
import { api } from '../services/api.js';
import { useShop } from '../context/ShopContext.jsx';

export default function AuthPage({ mode = 'login' }) {
    const [registerMode, setRegisterMode] = useState(mode === 'register');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const { setUser, user } = useShop();
    const { register, handleSubmit } = useForm();
    useEffect(() => setRegisterMode(mode === 'register'), [mode]);
    useEffect(() => { if (user) navigate(['admin', 'superAdmin'].includes(user.role) ? '/admin' : '/profile', { replace: true }); }, [user, navigate]);

    const submit = async values => {
        setBusy(true); setError('');
        try {
            const response = await api.post(`/auth/${registerMode ? 'register' : 'login'}`, values);
            setUser(response.data.data.user);
            navigate(response.data.data.user.role === 'admin' || response.data.data.user.role === 'superAdmin' ? '/admin' : '/profile');
        } catch (err) { setError(err.message); }
        finally { setBusy(false); }
    };

    return <main className="relative isolate grid min-h-[700px] place-items-center overflow-hidden bg-gradient-to-br from-[#fff6f3] via-[#f8fafc] to-[#e9f7f4] px-4 py-16">
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-8 h-72 w-72 rounded-full bg-rose-200/50 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-emerald-200/50 blur-3xl" />
        <form onSubmit={handleSubmit(submit)} className="relative w-full max-w-md rounded-[2rem] border border-white/80 bg-white/95 p-7 shadow-[0_24px_70px_rgba(15,23,42,0.14)] backdrop-blur sm:p-9">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c8102e] to-[#f58220] text-sm font-black tracking-tight text-white shadow-lg shadow-rose-900/15">SR</div>
            <p className="text-xs font-black tracking-[0.18em] text-[#c8102e]">WALTON CUSTOMER ACCOUNT</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight">{registerMode ? 'Create your account' : 'Welcome back'}</h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">{registerMode ? 'Create an account to keep your orders and favourite products together.' : 'Sign in to view your orders and continue shopping.'}</p>
            {error && <p role="alert" className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
            <div className="mt-6 space-y-4">
                {registerMode && <label className="block text-sm font-semibold">Full name<input {...register('name', { required: 'Enter your name' })} autoComplete="name" className="mt-1.5 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none transition focus:border-[#c8102e] focus:ring-4 focus:ring-rose-100" /></label>}
                <label className="block text-sm font-semibold">Email<input {...register('email', { required: 'Enter your email' })} type="email" autoComplete="email" className="mt-1.5 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none transition focus:border-[#c8102e] focus:ring-4 focus:ring-rose-100" /></label>
                <label className="block text-sm font-semibold">Password<span className="relative mt-1.5 block"><input {...register('password', { required: 'Enter your password', minLength: 8 })} type={showPassword ? 'text' : 'password'} autoComplete={registerMode ? 'new-password' : 'current-password'} className="h-12 w-full rounded-xl border border-slate-200 px-4 pr-12 font-normal outline-none transition focus:border-[#c8102e] focus:ring-4 focus:ring-rose-100" /><button type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} className="absolute inset-y-1 right-1 grid w-10 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8102e]">{showPassword ? <EyeOff size={19} /> : <Eye size={19} />}</button></span></label>
                {registerMode && <label className="block text-sm font-semibold">Phone number<input {...register('phone')} placeholder="01XXXXXXXXX" autoComplete="tel" className="mt-1.5 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none transition focus:border-[#c8102e] focus:ring-4 focus:ring-rose-100" /></label>}
            </div>
            <button disabled={busy} className="mt-6 w-full rounded-full bg-gradient-to-r from-[#c8102e] to-[#e45a35] py-4 font-extrabold text-white shadow-lg shadow-rose-900/15 transition hover:brightness-95 disabled:opacity-60">{busy ? 'Please waitâ€¦' : registerMode ? 'Create account' : 'Sign in'}</button>
            <button type="button" onClick={() => setRegisterMode(!registerMode)} className="mt-5 w-full text-sm font-semibold text-slate-500 transition hover:text-[#c8102e]">{registerMode ? 'Already have an account? Sign in' : 'New to Walton? Create an account'}</button>
        </form>
    </main>;
}

