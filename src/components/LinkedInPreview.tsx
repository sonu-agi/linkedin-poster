import React from 'react';
import { MoreHorizontal, Globe, ThumbsUp, MessageSquare, Repeat, Send } from 'lucide-react';

interface LinkedInPreviewProps {
    content: string;
    image?: string;
}

export const LinkedInPreview: React.FC<LinkedInPreviewProps> = ({ content, image }) => {
    return (
        <div className="linkedin-card">
            <div className="li-header">
                <div className="li-avatar">S</div>
                <div className="li-user-info">
                    <div className="li-name">Sonal Agnes S <span className="li-degree">• 1st</span></div>
                    <div className="li-headline">Software Engineer | AI & Cloud Enthusiast</div>
                    <div className="li-time">Just now • <Globe size={12} /></div>
                </div>
                <button className="li-more"><MoreHorizontal size={20} /></button>
            </div>

            <div className="li-content">
                {content ? (
                    <div className="li-text">{content}</div>
                ) : (
                    <div className="li-placeholder">Your post content will appear here...</div>
                )}
            </div>

            {image && (
                <div className="li-image">
                    <img src={image} alt="Post content" />
                </div>
            )}

            <div className="li-stats">
                <div className="li-reactions">
                    <div className="li-reaction-icons">👍❤️💡</div>
                    <span>0</span>
                </div>
                <div className="li-comments">0 comments • 0 reposts</div>
            </div>

            <div className="li-actions">
                <button className="li-action-btn"><ThumbsUp size={18} /> <span>Like</span></button>
                <button className="li-action-btn"><MessageSquare size={18} /> <span>Comment</span></button>
                <button className="li-action-btn"><Repeat size={18} /> <span>Repost</span></button>
                <button className="li-action-btn"><Send size={18} /> <span>Send</span></button>
            </div>
        </div>
    );
};
