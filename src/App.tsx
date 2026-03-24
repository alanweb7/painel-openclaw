/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Settings, 
  Moon, 
  Layout, 
  Search, 
  X, 
  ChevronDown, 
  Edit2, 
  Send,
  MessageSquare,
  Terminal,
  Code,
  BarChart2,
  Bell,
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type AuthMode = 'Token' | 'Password';

// --- Components ---

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-sidebar border border-border rounded-xl w-full max-w-lg overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between p-4 border-border">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} className="text-text-secondary hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6 space-y-6">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('Token');
  const [notifications, setNotifications] = useState(false);
  const [rightPanelTab, setRightPanelTab] = useState<'Skills' | 'Cron Jobs'>('Skills');
  const [skillSubTab, setSkillSubTab] = useState<'Installed' | 'Available'>('Installed');

  return (
    <div className="flex h-screen w-full bg-background text-text-primary overflow-hidden">
      {/* --- Left Sidebar --- */}
      <aside className="w-64 flex-shrink-0 bg-sidebar border-r border-border flex flex-col">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center border border-accent/30">
              <div className="w-4 h-4 bg-accent rounded-sm rotate-45 flex items-center justify-center">
                <div className="w-2 h-2 bg-sidebar rounded-full" />
              </div>
            </div>
            <span className="font-bold text-xl tracking-tight">ClawControl</span>
          </div>
          <button className="text-text-secondary hover:text-white transition-colors">
            <ChevronLeft size={18} />
          </button>
        </div>

        <div className="px-4 py-2">
          <button className="w-full bg-accent/10 hover:bg-accent/20 text-accent border border-accent/30 py-2 rounded-lg flex items-center justify-center gap-2 transition-all font-medium text-sm">
            <Plus size={16} />
            New Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <div className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-4">Sessions</div>
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="text-text-secondary text-sm mb-1">No sessions yet</div>
            <div className="text-text-secondary/50 text-xs">Start a new chat to begin</div>
          </div>
        </div>

        <div className="p-4 space-y-2">
          <button className="w-full bg-accent/10 hover:bg-accent/20 text-accent border border-accent/30 p-3 rounded-xl flex items-center gap-3 transition-all group">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-sidebar">
              <Plus size={20} />
            </div>
            <span className="font-semibold text-sm">Create New Agent</span>
          </button>

          <div className="bg-card border border-border p-3 rounded-xl flex items-center justify-between group cursor-pointer hover:border-accent/30 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center text-accent">
                <Terminal size={18} />
              </div>
              <div>
                <div className="text-[10px] font-bold text-text-secondary uppercase tracking-widest leading-none mb-1">Select Agent</div>
                <div className="text-sm font-medium leading-none">Unknown</div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-text-secondary">
              <Edit2 size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              <ChevronDown size={16} />
            </div>
          </div>
        </div>
      </aside>

      {/* --- Main Content --- */}
      <main className="flex-1 flex flex-col relative">
        {/* Top Bar */}
        <header className="h-14 border-b border-border flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="font-semibold text-sm">New Chat</h1>
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              Disconnected
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Thinking</span>
              <div className="w-10 h-5 bg-border rounded-full relative cursor-pointer p-1">
                <div className="w-3 h-3 bg-text-secondary rounded-full" />
              </div>
            </div>
            <button className="text-text-secondary hover:text-white transition-colors">
              <Moon size={18} />
            </button>
            <button className="text-text-secondary hover:text-white transition-colors">
              <Layout size={18} />
            </button>
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="text-text-secondary hover:text-white transition-colors"
            >
              <Settings size={18} />
            </button>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="max-w-2xl w-full flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center border border-accent/20 mb-6">
              <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center border border-accent/30">
                <div className="w-6 h-6 bg-accent rounded-sm rotate-45 flex items-center justify-center">
                  <div className="w-3 h-3 bg-sidebar rounded-full" />
                </div>
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-2">Start a Conversation</h2>
            <p className="text-text-secondary mb-8">Send a message to begin chatting with the AI assistant</p>
            
            <div className="flex flex-wrap justify-center gap-3">
              <button className="px-4 py-2 rounded-lg border border-border bg-card hover:bg-border transition-colors text-sm flex items-center gap-2">
                Explain a concept
              </button>
              <button className="px-4 py-2 rounded-lg border border-border bg-card hover:bg-border transition-colors text-sm flex items-center gap-2">
                Help me code
              </button>
              <button className="px-4 py-2 rounded-lg border border-border bg-card hover:bg-border transition-colors text-sm flex items-center gap-2">
                Analyze data
              </button>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-6">
          <div className="max-w-4xl mx-auto relative">
            <div className="bg-card border border-border rounded-xl p-4 flex flex-col gap-2 focus-within:border-accent/50 transition-all">
              <textarea 
                placeholder="Connecting..."
                className="bg-transparent border-none outline-none resize-none text-sm w-full h-12 placeholder:text-text-secondary/50"
                disabled
              />
              <div className="flex items-center justify-between">
                <div className="text-[10px] text-text-secondary/50 font-mono">0 / 4000</div>
                <div className="flex items-center gap-4">
                  <div className="text-[10px] text-text-secondary/50 flex items-center gap-2">
                    Press <span className="bg-border px-1 rounded">Enter</span> to send, <span className="bg-border px-1 rounded">Shift+Enter</span> for new line
                  </div>
                  <button className="w-10 h-10 bg-accent/20 text-accent rounded-full flex items-center justify-center hover:bg-accent/30 transition-all">
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- Right Sidebar --- */}
      <aside className="w-80 flex-shrink-0 bg-sidebar border-l border-border flex flex-col">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex bg-card p-1 rounded-lg w-full">
            <button 
              onClick={() => setRightPanelTab('Skills')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${rightPanelTab === 'Skills' ? 'bg-accent/10 text-accent' : 'text-text-secondary hover:text-white'}`}
            >
              Skills
            </button>
            <button 
              onClick={() => setRightPanelTab('Cron Jobs')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${rightPanelTab === 'Cron Jobs' ? 'bg-accent/10 text-accent' : 'text-text-secondary hover:text-white'}`}
            >
              Cron Jobs
            </button>
          </div>
          <button className="ml-2 text-text-secondary hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
            <input 
              type="text" 
              placeholder="Search..."
              className="w-full bg-card border border-border rounded-lg py-2 pl-9 pr-4 text-xs outline-none focus:border-accent/50 transition-all"
            />
          </div>

          <div className="flex items-center gap-4 border-b border-border pb-2">
            <button 
              onClick={() => setSkillSubTab('Installed')}
              className={`text-xs font-bold transition-all relative ${skillSubTab === 'Installed' ? 'text-accent' : 'text-text-secondary hover:text-white'}`}
            >
              Installed
              {skillSubTab === 'Installed' && <motion.div layoutId="subtab" className="absolute -bottom-2.5 left-0 right-0 h-0.5 bg-accent" />}
            </button>
            <button 
              onClick={() => setSkillSubTab('Available')}
              className={`text-xs font-bold transition-all relative ${skillSubTab === 'Available' ? 'text-accent' : 'text-text-secondary hover:text-white'}`}
            >
              Available
              {skillSubTab === 'Available' && <motion.div layoutId="subtab" className="absolute -bottom-2.5 left-0 right-0 h-0.5 bg-accent" />}
            </button>
          </div>

          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-text-secondary text-sm">No skills found</div>
          </div>
        </div>
      </aside>

      {/* --- Settings Modal --- */}
      <AnimatePresence>
        <Modal 
          isOpen={isSettingsOpen} 
          onClose={() => setIsSettingsOpen(false)} 
          title="Connection Settings"
        >
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Server URL</label>
              <input 
                type="text" 
                placeholder="wss://your-server.local"
                className="w-full bg-card border border-border rounded-lg p-3 text-sm outline-none focus:border-accent/50 transition-all"
              />
              <p className="text-[10px] text-text-secondary">WebSocket URL (e.g., wss://your-server.local or ws://localhost:8080)</p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Authentication Mode</label>
              <div className="flex bg-card p-1 rounded-lg border border-border">
                <button 
                  onClick={() => setAuthMode('Token')}
                  className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${authMode === 'Token' ? 'bg-accent text-sidebar' : 'text-text-secondary hover:text-white'}`}
                >
                  Token
                </button>
                <button 
                  onClick={() => setAuthMode('Password')}
                  className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${authMode === 'Password' ? 'bg-accent text-sidebar' : 'text-text-secondary hover:text-white'}`}
                >
                  Password
                </button>
              </div>
              <p className="text-[10px] text-text-secondary">Choose based on your server's gateway.auth.mode setting.</p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Gateway Token</label>
              <input 
                type="password" 
                placeholder="Enter your gateway token"
                className="w-full bg-card border border-border rounded-lg p-3 text-sm outline-none focus:border-accent/50 transition-all"
              />
              <p className="text-[10px] text-text-secondary">Required if authentication is enabled on the server.</p>
            </div>

            <div className="bg-card/50 border border-border p-4 rounded-xl flex items-center gap-3">
              <div className="w-2 h-2 bg-red-500 rounded-full" />
              <span className="text-sm text-text-secondary">Disconnected</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-sm font-semibold">Notifications</div>
                <div className="text-xs text-text-secondary">Get notified when an agent responds</div>
              </div>
              <div 
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-6 rounded-full relative cursor-pointer transition-all p-1 ${notifications ? 'bg-accent' : 'bg-border'}`}
              >
                <motion.div 
                  animate={{ x: notifications ? 24 : 0 }}
                  className="w-4 h-4 bg-white rounded-full shadow-sm" 
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button 
                onClick={() => setIsSettingsOpen(false)}
                className="flex-1 py-2.5 rounded-lg border border-border bg-card hover:bg-border transition-colors text-sm font-semibold"
              >
                Cancel
              </button>
              <button className="flex-1 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-sidebar transition-colors text-sm font-bold">
                Save & Connect
              </button>
            </div>
          </div>
        </Modal>
      </AnimatePresence>
    </div>
  );
}
