'use client';

import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle } from 'lucide-react';

interface PreviewProps {
    titles: string[];
    fileUrl: string; // Blob URL or base64
    fileName: string;
}

export default function Preview({ titles, fileUrl, fileName }: PreviewProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12 px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl text-center"
            >
                <div className="inline-flex items-center justify-center p-3 mb-6 bg-green-100 rounded-full dark:bg-green-900/30 text-green-600 dark:text-green-400">
                    <CheckCircle className="w-8 h-8" />
                </div>

                <h2 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
                    Presentation Ready!
                </h2>

                <div className="p-6 mb-8 text-left bg-white border border-gray-200 shadow-xl rounded-2xl dark:bg-gray-800 dark:border-gray-700">
                    <h3 className="mb-4 text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                        Slide Outline
                    </h3>
                    <ul className="space-y-3">
                        {titles.map((title, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                                <span className="flex items-center justify-center w-6 h-6 text-xs font-bold text-blue-600 bg-blue-100 rounded-full dark:bg-blue-900/50 dark:text-blue-400 shrink-0">
                                    {idx + 1}
                                </span>
                                <span className="font-medium">{title}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <a
                    href={fileUrl}
                    download={fileName}
                    className="inline-flex items-center gap-2 px-8 py-4 text-lg font-bold text-white transition-transform bg-green-600 rounded-xl hover:bg-green-700 hover:scale-105 shadow-lg shadow-green-500/20"
                >
                    <Download className="w-6 h-6" />
                    Download PowerPoint (.pptx)
                </a>
            </motion.div>
        </div>
    );
}
