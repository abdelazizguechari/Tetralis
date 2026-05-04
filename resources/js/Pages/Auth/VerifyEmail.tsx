import { Head, useForm } from '@inertiajs/react';

export default function VerifyEmail({ status }: { status?: string }) {
    const { post, processing } = useForm({});
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#0A0F1E] px-4">
            <Head title="Vérifier l'email" />
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
                <h1 className="mb-4 text-xl font-bold text-white">Vérifiez votre email</h1>
                <p className="mb-6 text-sm text-slate-400">Un lien de vérification a été envoyé à votre adresse email.</p>
                {status === 'verification-link-sent' && <p className="mb-4 text-sm text-green-400">Lien renvoyé !</p>}
                <button onClick={() => post(route('verification.send'))} disabled={processing}
                    className="rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-[#0A0F1E]">
                    Renvoyer le lien
                </button>
            </div>
        </div>
    );
}
