'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { Rule } from '@/lib/googleSheets';
import RuleList from '@/components/RuleList';
import { publishChanges } from '@/app/actions';
import { Loader2, RefreshCw, AlertCircle, CheckCircle2, X } from 'lucide-react';

export default function PreviewPage() {
    const [loading, setLoading] = useState(true);
    const [rules, setRules] = useState<Rule[]>([]);
    const [isPublishing, setIsPublishing] = useState(false);

    // Modal State
    const [showConfirm, setShowConfirm] = useState(false);
    const [publishResult, setPublishResult] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (!user) {
                router.push('/login');
            } else {
                try {
                    const res = await fetch('/api/preview');
                    const data = await res.json();
                    setRules(data);
                } catch (error) {
                    console.error('Failed to fetch preview');
                }
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, [router]);

    const handlePublishClick = () => {
        setShowConfirm(true);
        setPublishResult({ type: null, message: '' });
    };

    const confirmPublish = async () => {
        setShowConfirm(false); // Close confirm dialog
        setIsPublishing(true);

        try {
            const result = await publishChanges();
            if (result.success) {
                setPublishResult({ type: 'success', message: '¡Cambios publicados y sincronizados con éxito!' });
            } else {
                setPublishResult({ type: 'error', message: `Hubo un error al publicar: ${result.error}` });
            }
        } catch (error) {
            console.error(error);
            setPublishResult({ type: 'error', message: `Error de conexión: ${error instanceof Error ? error.message : String(error)}` });
        } finally {
            setIsPublishing(false);
        }
    };

    const closeResultModal = () => {
        setPublishResult({ type: null, message: '' });
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen text-orange-600">
            <Loader2 className="w-8 h-8 animate-spin mr-2" />
            <span>Cargando modo previsualización...</span>
        </div>
    );

    return (
        <main className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gray-900">
            {/* Background glowing orbs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-[128px] pointer-events-none" />

            <div className={`max-w-7xl mx-auto space-y-8 relative z-10 transition-all ${showConfirm || publishResult.type ? 'blur-sm brightness-50' : ''}`}>
                <div className="border border-white/10 p-6 rounded-2xl bg-white/5 backdrop-blur-sm relative">
                    <div className="absolute top-0 right-0 bg-orange-500/90 text-white px-4 py-1.5 text-xs font-bold rounded-bl-xl shadow-lg uppercase tracking-wider">
                        Modo Previsualización (Live)
                    </div>

                    <header className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6 pb-8 px-2 border-b border-white/5 mb-8">
                        <div className="text-center md:text-left space-y-2">
                            <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                                Revisión de Reglas
                            </h1>
                            <p className="text-gray-400 text-sm font-light tracking-wide">
                                Sincronización directa con Google Sheets
                            </p>
                        </div>

                        <button
                            onClick={handlePublishClick}
                            disabled={isPublishing}
                            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-bold rounded-xl shadow-lg shadow-orange-900/20 transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {isPublishing ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <RefreshCw className="w-5 h-5" />
                            )}
                            {isPublishing ? 'Sincronizando...' : 'Publicar al Sitio Oficial'}
                        </button>
                    </header>
                    <RuleList initialRules={rules} defaultDifficulty="Todas" />
                </div>
            </div>

            {/* Custom Confirm Modal */}
            {showConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-6 transform animate-in zoom-in-95 duration-200">
                        <div className="flex items-center gap-4 text-orange-500">
                            <AlertCircle className="w-10 h-10" />
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">¿Estás seguro?</h3>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300">
                            Esto actualizará la página principal para todos los usuarios. Asegúrate de que los datos en Google Sheets sean correctos.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setShowConfirm(false)}
                                className="px-4 py-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 rounded-lg transition-colors font-medium"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={confirmPublish}
                                className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg shadow-md transition-colors font-bold"
                            >
                                Sí, Publicar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Success/Error Modal */}
            {publishResult.type && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-6 transform animate-in zoom-in-95 duration-200 relative overflow-hidden">

                        {publishResult.type === 'success' ? (
                            <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
                        ) : (
                            <div className="absolute top-0 left-0 w-full h-1 bg-red-500"></div>
                        )}

                        <div className="flex flex-col items-center text-center gap-4">
                            {publishResult.type === 'success' ? (
                                <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                                    <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
                                </div>
                            ) : (
                                <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-full">
                                    <AlertCircle className="w-10 h-10 text-red-600 dark:text-red-400" />
                                </div>
                            )}

                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                {publishResult.type === 'success' ? '¡Éxito!' : 'Error'}
                            </h3>

                            <p className="text-gray-600 dark:text-gray-300">
                                {publishResult.message}
                            </p>
                        </div>

                        <button
                            onClick={closeResultModal}
                            className="w-full py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-xl transition-colors font-bold"
                        >
                            Cerrar
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}
