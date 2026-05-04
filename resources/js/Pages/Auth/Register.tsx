import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '', email: '', password: '', password_confirmation: '',
    });

    function submit(e: FormEvent) {
        e.preventDefault();
        post(route('register'));
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#0A0F1E] px-4">
            <Head title="Inscription" />
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <h1 className="mb-6 text-xl font-bold text-white">Créer un compte</h1>
                <form onSubmit={submit} className="space-y-4">
                    <input type="text" value={data.name} onChange={e => setData('name', e.target.value)}
                        placeholder="Nom complet" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white" />
                    <input type="email" value={data.email} onChange={e => setData('email', e.target.value)}
                        placeholder="Email" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white" />
                    <input type="password" value={data.password} onChange={e => setData('password', e.target.value)}
                        placeholder="Mot de passe" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white" />
                    <input type="password" value={data.password_confirmation} onChange={e => setData('password_confirmation', e.target.value)}
                        placeholder="Confirmer le mot de passe" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white" />
                    <button type="submit" disabled={processing}
                        className="w-full rounded-xl bg-cyan-500 py-3 text-sm font-semibold text-[#0A0F1E]">
                        {processing ? 'Création...' : 'Créer le compte'}
                    </button>
                </form>
            </div>
        </div>
    );
}
