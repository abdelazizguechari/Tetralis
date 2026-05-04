import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Dashboard() {
    return (
        <AppLayout title="Dashboard">
            <Head title="Dashboard" />
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">Bienvenue sur Tetralis Admin</h2>
                    <p className="mt-1 text-slate-400">Vue d'ensemble de votre plateforme</p>
                </div>
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {[
                        { label: 'Projets', value: '—' },
                        { label: 'Leads', value: '—' },
                        { label: 'Articles', value: '—' },
                        { label: 'Événements', value: '—' },
                    ].map((stat) => (
                        <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                            <p className="text-sm text-slate-400">{stat.label}</p>
                            <p className="mt-1 text-2xl font-bold text-white">{stat.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
