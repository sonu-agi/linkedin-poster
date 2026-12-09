import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { TrendingUp, Users, Send, Clock, AlertCircle, Copy, Check } from 'lucide-react';

interface ScheduledPost {
    id: string;
    topic: string;
    content: string;
    scheduledTime: string;
    status: 'scheduled' | 'posted' | 'draft';
}

const StatCard = ({ icon: Icon, label, value, color, index }: any) => (
    <motion.div
        className="stat-card glass-effect"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.2 } }}
    >
        <div className="stat-header">
            <div className="stat-icon" style={{ backgroundColor: `${color}20`, color: color }}>
                <Icon size={20} />
            </div>
            <span className="stat-label">{label}</span>
        </div>
        <div className="stat-value">{value}</div>
    </motion.div>
);

export const Dashboard: React.FC = () => {
    const [todayPost, setTodayPost] = useState<ScheduledPost | null>(null);
    const [hasCopied, setHasCopied] = useState(false);

    useEffect(() => {
        const savedPosts = localStorage.getItem('linker_posts');
        if (savedPosts) {
            const posts: ScheduledPost[] = JSON.parse(savedPosts);
            const today = new Date().toDateString();
            const match = posts.find(p => p.status === 'scheduled' && new Date(p.scheduledTime).toDateString() === today);
            setTodayPost(match || null);
        }
    }, []);

    const handleCopyAndGo = () => {
        if (!todayPost) return;
        navigator.clipboard.writeText(todayPost.content);
        setHasCopied(true);

        // Open LinkedIn in new tab
        setTimeout(() => {
            window.open('https://www.linkedin.com/feed/', '_blank');
            setHasCopied(false);

            // Mark as posted in storage
            const savedPosts = localStorage.getItem('linker_posts');
            if (savedPosts) {
                const posts: ScheduledPost[] = JSON.parse(savedPosts);
                const updated = posts.map(p => p.id === todayPost.id ? { ...p, status: 'posted' as const } : p);
                localStorage.setItem('linker_posts', JSON.stringify(updated));
                setTodayPost(null);
            }
        }, 1500);
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="glow-text">Hello, Engineer! 👋</h1>
                    <p className="text-muted">Your LinkedIn presence is looking sharp today.</p>
                </motion.div>
            </header>

            <AnimatePresence>
                {todayPost && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="today-alert glass-effect"
                    >
                        <div className="alert-message">
                            <AlertCircle size={24} />
                            <div>
                                <p><strong>Post Ready for Today:</strong> "{todayPost.topic}"</p>
                                <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>Ready to prepare your LinkedIn update.</span>
                            </div>
                        </div>
                        <button className="action-btn primary" onClick={handleCopyAndGo} disabled={hasCopied}>
                            {hasCopied ? <><Check size={18} /> Copied!</> : <><Copy size={18} /> Copy & Post</>}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="stats-grid">
                <StatCard icon={TrendingUp} label="Reach" value="12.4K" color="#0077b5" index={0} />
                <StatCard icon={Users} label="Engagements" value="842" color="#8e44ad" index={1} />
                <StatCard icon={Send} label="Posts" value="14" color="#27ae60" index={2} />
                <StatCard icon={Clock} label="Scheduled" value="3" color="#f39c12" index={3} />
            </div>

            <motion.div
                className="dashboard-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <GlassCard className="upcoming-posts">
                    <h3>Upcoming Strategy</h3>
                    <div className="post-list">
                        <p className="empty-state">Your content roadmap is looking clear. Ready for the next engineer insight?</p>
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
};
