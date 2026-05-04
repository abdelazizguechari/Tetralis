import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

export default function ResetPassword({ token, email }: { token: string; email: string }) {
    const { data, setData, post, processing } = useForm({ token, email, password: '', password_confirmation: '' });
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#0A0F1E] px-4">
            <Head title="Nouveau mot de passe" />
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <h1 className="mb-6 text-xl font-bold text-white">Nouveau mot de passe</h1>
                <form onSubmit={(e: FormEvent) => { e.preventDefault(); post(route('password.store')); }} className="space-y-4">
                    <input type="password" value={data.password} onChange={e => setData('password', e.target.value)}
                        placeholder="Nouveau mot de passe" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white" />
                    <input type="password" value={data.password_confirmation} onChange={e => setData('password_confirmation', e.target.value)}
                        placeholder="Confirmer" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white" />
                    <button type="submit" disabled={processing} className="w-full rounded-xl bg-cyan-500 py-3 text-sm font-semibold text-[#0A0F1E]">
                        {processing ? 'Enregistrement...' : 'Réinitialiser'}
                    </button>
                </form>
            </div>
        </div>
    );
}
