import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import HomepageNavbar from '@/components/homePage/HomepageNavbar';
import Head from 'next/head';

interface AnalysisResult {
    status: number;
    success: boolean;
    message?: string;
    domain: string;
};


const AnalyzeURL = () => {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

    const handleAnalyze = async () => {
        if (!url) {
            toast.error('Please enter a URL');
            return;
        }

        try {
            setLoading(true);
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/websitechecker/validate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ domain: url }),
            });

            const data: AnalysisResult = await response.json();
            setAnalysis(data);
            if (data.success) {
                setAnalysis(data);
                toast.success('Valid Website!');
            } else {
                toast.error(data.message || 'Failed to analyze URL');
            }
        } catch (error) {
            console.error('Error analyzing URL:', error);
            toast.error('An error occurred while analyzing the URL');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Head>
                <title>VALORANT Website Checker</title>
                <meta name="description" content="Verify the authenticity of VALORANT-related websites and protect your account from suspicious URLs." />
            </Head>
            <HomepageNavbar />
            <div className="min-h-screen bg-[#151515] text-white">
                <ToastContainer />

                {/* Header */}
                <div className="w-full bg-black/30 py-6">
                    <h1 className="text-center text-3xl font-bold">VALORANT Website Checker</h1>
                </div>

                {/* Main Content */}
                <div className="container mx-auto px-4 py-12 max-w-3xl">
                    <div className="bg-black/40 rounded-lg p-6 backdrop-blur-sm">
                        {/* Input Section */}
                        <div className="space-y-4">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="url" className="text-lg">
                                    Enter Website URL to Check
                                </label>
                                <input
                                    type="url"
                                    id="url"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    placeholder="https://example.com"
                                    className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none"
                                />
                            </div>

                            <button
                                onClick={handleAnalyze}
                                disabled={loading}
                                className={`w-full py-3 rounded ${loading
                                    ? 'bg-gray-600 cursor-not-allowed'
                                    : 'bg-blue-600 hover:bg-blue-700'
                                    } transition-colors`}
                            >
                                {loading ? 'Checking...' : 'Check Website'}
                            </button>
                        </div>

                        {/* Results Section */}
                        {analysis && (
                            <div className="mt-8 space-y-4">
                                <h2 className="text-xl font-semibold border-b border-gray-700 pb-2">
                                    Analysis Results
                                </h2>
                                <div className="space-y-2">
                                    <div className="bg-gray-800/50 p-4 rounded">
                                        <h3 className="font-medium text-gray-300">URL</h3>
                                        <p className="text-gray-400">{analysis.domain}</p>
                                    </div>

                                    <div className="bg-gray-800/50 p-4 rounded">
                                        <h3 className="font-medium text-gray-300">Status</h3>
                                        <p className={`${analysis.success ? 'text-green-400' : 'text-red-400'}`}>
                                            {analysis.success ? 'Valid Website To Sign In' : 'Invalid Website To Sign In'}
                                        </p>
                                        {analysis.success ? (
                                            <div className="mt-4">
                                                <a
                                                    href={analysis.domain}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-block px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded transition-colors duration-200"
                                                >
                                                    Visit Website
                                                </a>
                                                <p className="text-gray-400 text-sm mt-2">
                                                    ⚠️ Always verify the URL before entering any login credentials
                                                </p>
                                            </div>
                                        ) : (
                                            <p className="text-yellow-400 text-sm mt-2">
                                                ⚠️ We recommend not visiting this website as it may be unsafe
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Add this after the analysis results card */}
                        <div className="mt-8 space-y-4">
                            <h2 className="text-xl font-semibold border-b border-gray-700 pb-2">
                                Valorant Account Recovery Information
                            </h2>
                            <div className="space-y-2">
                                <div className="bg-gray-800/50 p-4 rounded">
                                    <h3 className="font-medium text-gray-300">Account Recovery Tool</h3>
                                    <p className="text-gray-400 mb-2">
                                        The Account Recovery Tool is the fastest way to get your account back. If it doesn&apos;t work, you can submit a ticket for support.
                                    </p>
                                    <a
                                        href="https://support-valorant.riotgames.com/hc/en-us/articles/360046229573-Recover-Your-Account"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-400 hover:text-blue-300 underline"
                                    >
                                        Visit Recovery Page
                                    </a>
                                </div>

                                <div className="bg-gray-800/50 p-4 rounded">
                                    <h3 className="font-medium text-gray-300">Important Notes</h3>
                                    <ul className="text-gray-400 list-disc list-inside space-y-2 mt-2">
                                        <li>Deleted accounts cannot be recovered</li>
                                        <li>Check for mistyped or incorrect account information</li>
                                        <li>Verify server status before attempting recovery</li>
                                        <li>Permanently banned accounts cannot be recovered</li>
                                    </ul>
                                </div>

                                <div className="bg-gray-800/50 p-4 rounded">
                                    <h3 className="font-medium text-gray-300">Post-Recovery Services</h3>
                                    <ul className="text-gray-400 list-disc list-inside space-y-2 mt-2">
                                        <li>Revert unauthorized summoner name changes</li>
                                        <li>Reverse unauthorized purchases</li>
                                        <li>Report suspicious transactions</li>
                                        <li>Enable two-factor authentication for security</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AnalyzeURL; 