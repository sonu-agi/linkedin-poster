import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import {
    ChevronLeft,
    ChevronRight,
    Plus,
    Calendar as CalendarIcon,
    Clock,
    Edit2,
    Trash2,
    ExternalLink
} from 'lucide-react';

interface ScheduledPost {
    id: string;
    topic: string;
    content: string;
    scheduledTime: string;
    status: 'scheduled' | 'posted' | 'draft';
    image?: string;
}

export const Scheduler: React.FC = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [posts, setPosts] = useState<ScheduledPost[]>([]);
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

    useEffect(() => {
        const savedPosts = localStorage.getItem('linker_posts');
        if (savedPosts) {
            setPosts(JSON.parse(savedPosts));
        }
    }, []);

    const getDaysInMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const monthName = currentDate.toLocaleString('default', { month: 'long' });

    const getPostsForDay = (day: number) => {
        return posts.filter(post => {
            const postDate = new Date(post.scheduledTime);
            return postDate.getDate() === day &&
                postDate.getMonth() === currentDate.getMonth() &&
                postDate.getFullYear() === currentDate.getFullYear();
        });
    };

    return (
        <div className="scheduler-v2-container">
            <header className="dashboard-header">
                <h1 className="glow-text">Content Schedule</h1>
                <p className="text-muted">Plan your consistent engineering presence.</p>
            </header>

            <div className="scheduler-layout">
                <div className="calendar-section">
                    <GlassCard padding="32px">
                        <div className="calendar-header">
                            <h2>{monthName} {currentDate.getFullYear()}</h2>
                            <div className="calendar-nav">
                                <button className="nav-btn" onClick={prevMonth}><ChevronLeft size={20} /></button>
                                <button className="nav-btn" onClick={() => setCurrentDate(new Date())}>Today</button>
                                <button className="nav-btn" onClick={nextMonth}><ChevronRight size={20} /></button>
                            </div>
                        </div>

                        <div className="calendar-grid-v2">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <div key={day} className="weekday-label">{day}</div>
                            ))}

                            {[...Array(firstDay)].map((_, i) => (
                                <div key={`empty-${i}`} className="calendar-day empty" />
                            ))}

                            {[...Array(daysInMonth)].map((_, i) => {
                                const day = i + 1;
                                const isToday = new Date().toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();
                                const isSelected = selectedDate?.toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();
                                const dayPosts = getPostsForDay(day);

                                return (
                                    <motion.div
                                        key={day}
                                        className={`calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${dayPosts.length > 0 ? 'has-posts' : ''}`}
                                        onClick={() => setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                    >
                                        <span className="day-number">{day}</span>
                                        {dayPosts.length > 0 && (
                                            <div className="day-dots">
                                                {dayPosts.slice(0, 3).map(p => (
                                                    <div key={p.id} className={`post-dot ${p.status}`} />
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </div>
                    </GlassCard>
                </div>

                <div className="day-details-section">
                    <GlassCard padding="32px" className="details-card">
                        <div className="details-header">
                            <h3>{selectedDate?.toLocaleDateString('default', { day: 'numeric', month: 'long' })}</h3>
                            <button className="action-btn-sm primary"><Plus size={16} /> New Post</button>
                        </div>

                        <div className="day-posts-list">
                            <AnimatePresence mode="wait">
                                {selectedDate && getPostsForDay(selectedDate.getDate()).length > 0 ? (
                                    getPostsForDay(selectedDate.getDate()).map(post => (
                                        <motion.div
                                            key={post.id}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="scheduled-item glass-effect"
                                        >
                                            <div className="item-time">
                                                <Clock size={14} />
                                                {new Date(post.scheduledTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                            <h4>{post.topic}</h4>
                                            <p>{post.content.substring(0, 60)}...</p>
                                            <div className="item-actions">
                                                <button className="icon-btn-sm"><Edit2 size={14} /></button>
                                                <button className="icon-btn-sm"><Trash2 size={14} /></button>
                                                <button className="icon-btn-sm neon"><ExternalLink size={14} /></button>
                                            </div>
                                        </motion.div>
                                    ))
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="empty-details"
                                    >
                                        <CalendarIcon size={48} />
                                        <p>No posts scheduled for this date.</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
};
