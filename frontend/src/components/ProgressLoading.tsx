'use client';

import { motion } from 'framer-motion';
import { Loader2, CheckCircle2, Circle } from 'lucide-react';
import { useState, useEffect } from 'react';

const STEPS = [
    { id: 1, label: 'Generating Outline...' },
    { id: 2, label: 'Finding Images...' },
    { id: 3, label: 'Polishing Slides...' },
    { id: 4, label: 'Finalizing Presentation...' },
];

export default function ProgressLoading() {
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        // Simulate progress steps while waiting for backend
        const interval = setInterval(() => {
            setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
        }, 3000); // Change step every 3 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full max-w-md p-8 bg-white shadow-2xl rounded-2xl dark:bg-gray-800"
            >
                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-center mb-4">
                        <div className="relative w-16 h-16">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-4 border-t-blue-600 border-blue-200 rounded-full dark:border-blue-900 dark:border-t-blue-500"
                            />
                            <div className="absolute inset-0 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                <Loader2 className="w-6 h-6 animate-pulse" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {STEPS.map((step, index) => {
                            const isActive = index === currentStep;
                            const isCompleted = index < currentStep;

                            return (
                                <motion.div
                                    key={step.id}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: index * 0.2 }}
                                    className={`flex items-center gap-3 ${isActive ? 'text-blue-600 font-medium' :
                                            isCompleted ? 'text-green-600' : 'text-gray-400'
                                        }`}
                                >
                                    {isCompleted ? (
                                        <CheckCircle2 className="w-5 h-5" />
                                    ) : isActive ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <Circle className="w-5 h-5" />
                                    )}
                                    <span>{step.label}</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
