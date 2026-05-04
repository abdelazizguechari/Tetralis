import { createInertiaApp } from '@inertiajs/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import createServer from '@inertiajs/react/server';
import React from 'react';
import ReactDOMServer from 'react-dom/server';

const appName = 'Tetralis Solutions';

createServer((page) =>
    createInertiaApp({
        page,
        title: (title) => (title ? `${title} — ${appName}` : appName),
        render: ReactDOMServer.renderToString,

        resolve: (name) =>
            resolvePageComponent(
                `./Pages/${name}.tsx`,
                import.meta.glob('./Pages/**/*.tsx')
            ),

        setup: ({ App, props }) => {
            const queryClient = new QueryClient({
                defaultOptions: {
                    queries: { staleTime: 60_000, retry: 1 },
                },
            });

            return (
                <QueryClientProvider client={queryClient}>
                    <App {...props} />
                </QueryClientProvider>
            );
        },
    })
);
