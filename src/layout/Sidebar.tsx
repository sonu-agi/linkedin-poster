import React from 'react';
import { LayoutDashboard, PenTool, Calendar, Settings, LogOut } from 'lucide-react';

interface SidebarItemProps {
    icon: React.ElementType;
    label: string;
    active?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, active }) => (
    <div className={`sidebar-item ${active ? 'active' : ''}`}>
        <Icon size={20} />
        <span>{label}</span>
    </div>
);

interface SidebarProps {
    onNavigate: (view: string) => void;
    currentView: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNavigate, currentView }) => {
    return (
        <aside className="sidebar glass-effect">
            <div className="logo-container">
                <div className="logo-icon">L</div>
                <h2 className="gradient-text">Linker</h2>
            </div>

            <nav className="nav-section">
                <div onClick={() => onNavigate('dashboard')}>
                    <SidebarItem icon={LayoutDashboard} label="Dashboard" active={currentView === 'dashboard'} />
                </div>
                <div onClick={() => onNavigate('creator')}>
                    <SidebarItem icon={PenTool} label="Creator" active={currentView === 'creator'} />
                </div>
                <div onClick={() => onNavigate('scheduler')}>
                    <SidebarItem icon={Calendar} label="Scheduler" active={currentView === 'scheduler'} />
                </div>
            </nav>

            <div className="bottom-section">
                <SidebarItem icon={Settings} label="Settings" />
                <SidebarItem icon={LogOut} label="Logout" />
            </div>
        </aside>
    );
};
