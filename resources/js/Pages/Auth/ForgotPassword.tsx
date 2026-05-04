import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing } = useForm({ email: '' });
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#0A0F1E] px-4">
            <Head title="Mot de passe oublié" />
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <h1 className="mb-4 text-xl font-bold text-white">Réinitialiser le mot de passe</h1>
                {status && <p className="mb-4 text-sm text-green-400">{status}</p>}
                <form onSubmit={(e: FormEvent) => { e.preventDefault(); post(route('password.email')); }} className="space-y-4">
                    <input type="email" value={data.email} onChange={e => setData('email', e.target.value)}
                        placeholder="votre@email.com" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white" />
                    <button type="submit" disabled={processing} className="w-full rounded-xl bg-cyan-500 py-3 text-sm font-semibold text-[#0A0F1E]">
                        {processing ? 'Envoi...' : 'Envoyer le lien'}
                    </button>
                </form>
            </div>
        </div>
    );
}
