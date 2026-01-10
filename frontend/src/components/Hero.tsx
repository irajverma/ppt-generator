'use client';

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import React, { useState } from 'react';

interface HeroProps {
    onSubmit: (topic: string, slides: number) => void;
}

export default function Hero({ onSubmit }: HeroProps) {
    const [topic, setTopic] = useState('');
    const [slides, setSlides] = useState(5);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (topic.trim()) {
            onSubmit(topic, slides);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-sm text-blue-600 bg-blue-50 rounded-full dark:bg-blue-900/20 dark:text-blue-400">
                    <Sparkles className="w-4 h-4" />
                    <span className="font-medium">AI-Powered Presentation Generator</span>
                </div>

                <h1 className="mb-6 text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-6xl">
                    Beautiful slides in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">seconds</span>
                </h1>

                <p className="max-w-2xl mx-auto mb-10 text-lg text-gray-600 dark:text-gray-400">
                    Just type a topic and let our AI create a professional, polished presentation for you.
                    No design skills required.
                </p>

                <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto">
                    <div className="flex flex-col gap-4 p-2 bg-white rounded-xl shadow-lg dark:bg-gray-800/50 dark:border dark:border-gray-700 sm:flex-row sm:items-center">
                        <input
                            type="text"
                            placeholder="e.g., The Future of AI in Healthcare"
                            className="flex-1 px-4 py-3 text-gray-900 bg-transparent border-0 focus:ring-0 placeholder:text-gray-400 dark:text-gray-100"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            required
                        />

                        <div className="flex items-center gap-2 px-4 sm:border-l sm:border-gray-200 dark:border-gray-700">
                            <span className="text-sm text-gray-500">Slides:</span>
                            <input
                                type="number"
                                min={1}
                                max={20}
                                value={slides}
                                onChange={(e) => setSlides(parseInt(e.target.value))}
                                className="w-12 p-1 text-center bg-transparent border rounded"
                            />
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full mt-4 flex items-center justify-center gap-2 px-8 py-3.5 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all shadow-md shadow-blue-500/20"
                    >
                        Generate Presentation
                        <ArrowRight className="w-5 h-5" />
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
}
