import { useState, FormEvent } from 'react';
import { LoaderCircle, Sparkles, Copy, Lightbulb, Zap, ListChecks, Target } from 'lucide-react';
import { Icon } from '@/components/icon';

interface ImprovedPrompt {
    original: string;
    improved: string;
}

export function HeroSection() {
    const [idea, setIdea] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<ImprovedPrompt | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        
        if (idea.trim().length < 10) {
            setError('Please provide a more detailed idea (at least 10 characters)');
            return;
        }

        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch('/api/improve-prompt', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({ idea }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to improve prompt');
            }

            const data = await response.json();
            setResult(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setIdea('');
        setResult(null);
        setError(null);
    };

    return (
        <div className="w-full">
            <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-24">
                {/* Hero Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold tracking-tight text-[#1b1b18] sm:text-5xl lg:text-6xl dark:text-[#EDEDEC] mb-4">
                        Turn Your Idea Into a{' '}
                        <span className="text-[#f53003] dark:text-[#FF4433]">Clear Plan</span>
                    </h1>
                    <p className="text-lg text-[#706f6c] dark:text-[#A1A09A] max-w-2xl mx-auto">
                        Describe your website idea in a few words, and we'll transform it into a 
                        structured, actionable prompt that captures all the important details.
                    </p>
                </div>

                {/* Main Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label 
                            htmlFor="idea" 
                            className="block text-sm font-medium text-[#1b1b18] dark:text-[#EDEDEC] mb-2"
                        >
                            What website do you want to build?
                        </label>
                        <textarea
                            id="idea"
                            value={idea}
                            onChange={(e) => setIdea(e.target.value)}
                            placeholder="Example: A modern e-commerce store for selling handmade jewelry with a blog section..."
                            rows={4}
                            className="w-full rounded-lg border border-[#e3e3e0] bg-white px-4 py-3 text-[#1b1b18] placeholder-[#9e9e9b] focus:border-[#f53003] focus:outline-none focus:ring-2 focus:ring-[#f53003]/20 dark:border-[#3E3E3A] dark:bg-[#161615] dark:text-[#EDEDEC] dark:placeholder-[#706f6c] dark:focus:border-[#FF4433] dark:focus:ring-[#FF4433]/20"
                            disabled={isLoading}
                        />
                        {error && (
                            <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                {error}
                            </p>
                        )}
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={isLoading || idea.trim().length < 10}
                            className="flex items-center justify-center gap-2 rounded-lg bg-[#f53003] px-6 py-3 text-sm font-medium text-white hover:bg-[#dc2b02] focus:outline-none focus:ring-2 focus:ring-[#f53003] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-[#FF4433] dark:hover:bg-[#ff3322] dark:focus:ring-[#FF4433]"
                        >
                            {isLoading ? (
                                <>
                                    <Icon 
                                        iconNode={LoaderCircle}
                                        className="h-4 w-4 animate-spin" 
                                    />
                                    Improving...
                                </>
                            ) : (
                                <>
                                    <Icon iconNode={Sparkles} className="h-4 w-4" />
                                    Improve My Idea
                                </>
                            )}
                        </button>

                        {result && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="rounded-lg border border-[#e3e3e0] bg-white px-6 py-3 text-sm font-medium text-[#1b1b18] hover:bg-[#FDFDFC] focus:outline-none focus:ring-2 focus:ring-[#f53003] focus:ring-offset-2 dark:border-[#3E3E3A] dark:bg-[#161615] dark:text-[#EDEDEC] dark:hover:bg-[#1a1a19]"
                            >
                                Start Over
                            </button>
                        )}
                    </div>
                </form>

                {/* Results Section */}
                {result && (
                    <div className="mt-12 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="rounded-lg border border-[#e3e3e0] bg-white p-6 dark:border-[#3E3E3A] dark:bg-[#161615]">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">
                                    Enhanced Prompt
                                </h3>
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(result.improved);
                                    }}
                                    className="flex items-center gap-2 rounded-md border border-[#e3e3e0] px-3 py-1.5 text-sm text-[#706f6c] hover:bg-[#FDFDFC] dark:border-[#3E3E3A] dark:text-[#A1A09A] dark:hover:bg-[#1a1a19]"
                                >
                                    <Icon iconNode={Copy} className="h-4 w-4" />
                                    Copy
                                </button>
                            </div>
                            <div className="prose prose-sm dark:prose-invert max-w-none">
                                <div className="whitespace-pre-wrap text-[#1b1b18] dark:text-[#EDEDEC] leading-relaxed">
                                    {result.improved.split('\n').map((line, idx) => {
                                        // Handle markdown-style bold
                                        if (line.startsWith('**') && line.endsWith('**')) {
                                            return (
                                                <div key={idx} className="font-semibold text-base mt-4 mb-2">
                                                    {line.replace(/\*\*/g, '')}
                                                </div>
                                            );
                                        }
                                        // Handle list items
                                        if (line.startsWith('- ')) {
                                            return (
                                                <div key={idx} className="ml-4 mb-1 text-[#706f6c] dark:text-[#A1A09A]">
                                                    • {line.substring(2)}
                                                </div>
                                            );
                                        }
                                        // Regular text
                                        return line ? (
                                            <div key={idx} className="mb-2">
                                                {line}
                                            </div>
                                        ) : (
                                            <div key={idx} className="h-2" />
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Tips Section */}
                        <div className="rounded-lg border border-[#fef3c7] bg-[#fffbeb] p-6 dark:border-[#4a3f1a] dark:bg-[#1f1b0f]">
                            <div className="flex gap-3">
                                <Icon iconNode={Lightbulb} className="h-5 w-5 text-[#f59e0b] flex-shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-semibold text-[#92400e] dark:text-[#fcd34d] mb-1">
                                        Next Steps
                                    </h4>
                                    <p className="text-sm text-[#78350f] dark:text-[#fde68a]">
                                        Use this enhanced prompt with your favorite AI assistant or development team 
                                        to start building your website. The structured format ensures all important 
                                        aspects are covered.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Features Grid */}
                {!result && (
                    <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#fff7ed] dark:bg-[#1f1b0f]">
                                <Icon iconNode={Zap} className="h-6 w-6 text-[#f53003] dark:text-[#FF4433]" />
                            </div>
                            <h3 className="text-sm font-semibold text-[#1b1b18] dark:text-[#EDEDEC] mb-2">
                                Instant Enhancement
                            </h3>
                            <p className="text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                Get a detailed, structured prompt in seconds
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#fff7ed] dark:bg-[#1f1b0f]">
                                <Icon iconNode={ListChecks} className="h-6 w-6 text-[#f53003] dark:text-[#FF4433]" />
                            </div>
                            <h3 className="text-sm font-semibold text-[#1b1b18] dark:text-[#EDEDEC] mb-2">
                                Complete Coverage
                            </h3>
                            <p className="text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                Covers features, audience, design, and technical needs
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#fff7ed] dark:bg-[#1f1b0f]">
                                <Icon iconNode={Target} className="h-6 w-6 text-[#f53003] dark:text-[#FF4433]" />
                            </div>
                            <h3 className="text-sm font-semibold text-[#1b1b18] dark:text-[#EDEDEC] mb-2">
                                Ready to Use
                            </h3>
                            <p className="text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                Copy and use with any development tool or team
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
