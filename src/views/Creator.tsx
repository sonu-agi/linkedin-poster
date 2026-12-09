import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { LinkedInPreview } from '../components/LinkedInPreview';
import { Sparkles, Send, Calendar, Image as ImageIcon, X, Wand2 } from 'lucide-react';
import { refinePostWithAI, generatePostWithAI } from '../services/ai';
import type { Vibe } from '../services/ai';

export const Creator: React.FC = () => {
    const [topic, setTopic] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isRefining, setIsRefining] = useState(false);
    const [selectedVibe, setSelectedVibe] = useState<Vibe>('Detailed');
    const [showRefineSuite, setShowRefineSuite] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleGenerate = async () => {
        if (!topic) {
            alert("Please enter a topic first!");
            return;
        }
        setIsGenerating(true);
        try {
            const generated = await generatePostWithAI(topic);
            setContent(generated);
        } catch (error: any) {
            alert(`AI Generation failed: ${error.message || "Unknown error"}`);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleRefine = async () => {
        if (!content) return;
        setIsRefining(true);
        try {
            const refined = await refinePostWithAI(content, selectedVibe);
            setContent(refined);
            setShowRefineSuite(false);
        } catch (error: any) {
            alert(`AI Refinement failed: ${error.message || "Unknown error"}`);
        } finally {
            setIsRefining(false);
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const saveToSchedule = (status: 'scheduled' | 'posted') => {
        if (!content) return;
        setIsSaving(true);

        const newPost = {
            id: Date.now().toString(),
            topic: topic || "Engineering Update",
            content,
            image,
            scheduledTime: status === 'scheduled' ? new Date(Date.now() + 86400000).toISOString() : new Date().toISOString(),
            status
        };

        const savedPosts = localStorage.getItem('linker_posts');
        const posts = savedPosts ? JSON.parse(savedPosts) : [];
        posts.push(newPost);
        localStorage.setItem('linker_posts', JSON.stringify(posts));

        setTimeout(() => {
            setIsSaving(false);
            setTopic('');
            setContent('');
            setImage(null);
            alert(status === 'scheduled' ? "Post scheduled for tomorrow!" : "Post saved to archives!");
        }, 1000);
    };

    return (
        <div className="creator-container">
            <header className="dashboard-header">
                <h1 className="glow-text">Creator v2</h1>
                <p className="text-muted">AI-powered content engine for the modern engineer.</p>
            </header>

            <div className="creator-grid">
                <div className="editor-side">
                    <GlassCard className="input-card">
                        <div className="input-group">
                            <label>Topic or Raw Thought</label>
                            <div className="topic-input-wrapper">
                                <input
                                    type="text"
                                    placeholder="e.g. Why I prefer Rust over C++"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                />
                                <button
                                    className="generate-btn"
                                    onClick={handleGenerate}
                                    disabled={isGenerating}
                                >
                                    <Sparkles size={18} />
                                    {isGenerating ? 'Drafting...' : 'First Draft'}
                                </button>
                            </div>
                        </div>

                        <div className="input-group">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <label>Post Content</label>
                                <button
                                    className="icon-btn-sm neon"
                                    onClick={() => setShowRefineSuite(!showRefineSuite)}
                                    title="Refine with AI"
                                >
                                    <Wand2 size={16} />
                                </button>
                            </div>

                            <AnimatePresence>
                                {showRefineSuite && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="ai-refine-suite"
                                    >
                                        <div className="vibe-selector">
                                            {(['Detailed', 'Punchy', 'Thought-Leader'] as Vibe[]).map(vibe => (
                                                <button
                                                    key={vibe}
                                                    className={`vibe-btn ${selectedVibe === vibe ? 'active' : ''}`}
                                                    onClick={() => setSelectedVibe(vibe)}
                                                >
                                                    {vibe}
                                                </button>
                                            ))}
                                        </div>
                                        <button
                                            className="refine-action-btn"
                                            onClick={handleRefine}
                                            disabled={isRefining || !content}
                                        >
                                            {isRefining ? 'Refining...' : <><Sparkles size={16} /> Refine with Gemini</>}
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <textarea
                                placeholder="Paste your content here or use the generator..."
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                rows={10}
                            />
                        </div>

                        <div className="input-group">
                            <label>Media</label>
                            <div className="image-upload-zone" onClick={() => document.getElementById('img-input')?.click()}>
                                {image ? (
                                    <div className="uploaded-preview-container">
                                        <img src={image} className="uploaded-preview" alt="Upload" />
                                        <button className="remove-img" onClick={(e) => { e.stopPropagation(); setImage(null); }}>
                                            <X size={14} />
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <ImageIcon size={32} />
                                        <span>Click to upload post image</span>
                                    </>
                                )}
                                <input
                                    type="file"
                                    id="img-input"
                                    hidden
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                />
                            </div>
                        </div>

                        <div className="editor-actions">
                            <div className="primary-actions" style={{ width: '100%', justifyContent: 'flex-end' }}>
                                <button
                                    className="action-btn outline"
                                    disabled={!content || isSaving}
                                    onClick={() => saveToSchedule('scheduled')}
                                >
                                    <Calendar size={18} /> {isSaving ? 'Saving...' : 'Schedule'}
                                </button>
                                <button
                                    className="action-btn primary"
                                    disabled={!content || isSaving}
                                    onClick={() => saveToSchedule('posted')}
                                >
                                    <Send size={18} /> Post Now
                                </button>
                            </div>
                        </div>
                    </GlassCard>
                </div>

                <div className="preview-side">
                    <h3>Linker Preview</h3>
                    <LinkedInPreview content={content} image={image || undefined} />
                </div>
            </div>
        </div>
    );
};
