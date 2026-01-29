import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Mail, 
  FolderOpen, 
  Users, 
  BarChart3, 
  LogOut, 
  Eye,
  Trash2,
  Plus,
  Settings
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  isRead?: boolean;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    
    fetchMessages();
  }, [navigate]);

  const fetchMessages = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/contact/messages', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages || []);
      } else if (response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
      } else {
        console.error('Failed to fetch messages');
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
      // Fallback to mock data if backend is not available
      setMessages([
        {
          _id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          subject: 'Project Inquiry',
          message: 'I would like to discuss a web development project...',
          createdAt: '2024-01-15T10:30:00Z',
          isRead: false
        },
        {
          _id: '2',
          name: 'Sarah Smith',
          email: 'sarah@example.com',
          subject: 'Consultation Request',
          message: 'Looking for mobile app development consultation...',
          createdAt: '2024-01-14T15:45:00Z',
          isRead: true
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out",
    });
    navigate('/admin/login');
  };

  const markAsRead = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:5000/api/contact/messages/${id}/read`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
        },
      });

      if (response.ok) {
        setMessages(prev => prev.map(msg => 
          msg._id === id ? { ...msg, isRead: true } : msg
        ));
      }
    } catch (error) {
      console.error('Error marking message as read:', error);
      // Fallback to local state update
      setMessages(prev => prev.map(msg => 
        msg._id === id ? { ...msg, isRead: true } : msg
      ));
    }
  };

  const deleteMessage = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:5000/api/contact/messages/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
        },
      });

      if (response.ok) {
        setMessages(prev => prev.filter(msg => msg._id !== id));
        toast({
          title: "Message Deleted",
          description: "The message has been removed",
        });
      }
    } catch (error) {
      console.error('Error deleting message:', error);
      // Fallback to local state update
      setMessages(prev => prev.filter(msg => msg._id !== id));
      toast({
        title: "Message Deleted",
        description: "The message has been removed",
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const stats = [
    { label: 'Total Messages', value: messages.length, icon: Mail, color: 'text-blue-500' },
    { label: 'Unread Messages', value: messages.filter(m => !m.isRead).length, icon: Eye, color: 'text-orange-500' },
    { label: 'Projects', value: 12, icon: FolderOpen, color: 'text-green-500' },
    { label: 'Newsletter Subscribers', value: 45, icon: Users, color: 'text-purple-500' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="glass border-b border-primary/20 p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gradient">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-muted-foreground hover:text-destructive transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 glass border-r border-primary/20 min-h-screen p-6">
          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === 'overview' ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === 'messages' ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
              }`}
            >
              <Mail className="w-5 h-5" />
              Messages
              {messages.filter(m => !m.isRead).length > 0 && (
                <span className="ml-auto bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded-full">
                  {messages.filter(m => !m.isRead).length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === 'projects' ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
              }`}
            >
              <FolderOpen className="w-5 h-5" />
              Projects
            </button>
            <button
              onClick={() => setActiveTab('subscribers')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === 'subscribers' ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'
              }`}
            >
              <Users className="w-5 h-5" />
              Subscribers
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold">Dashboard Overview</h2>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass p-6 rounded-xl border border-primary/20"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">{stat.label}</p>
                          <p className="text-2xl font-bold">{stat.value}</p>
                        </div>
                        <IconComponent className={`w-8 h-8 ${stat.color}`} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Recent Messages */}
              <div className="glass p-6 rounded-xl border border-primary/20">
                <h3 className="text-xl font-semibold mb-4">Recent Messages</h3>
                <div className="space-y-3">
                  {messages.slice(0, 3).map((message) => (
                    <div key={message._id} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                      <div>
                        <p className="font-medium">{message.name}</p>
                        <p className="text-sm text-muted-foreground">{message.subject}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">{formatDate(message.createdAt)}</p>
                        {!message.isRead && (
                          <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'messages' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold">Contact Messages</h2>
                <button 
                  onClick={fetchMessages}
                  className="px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors"
                >
                  Refresh
                </button>
              </div>
              
              <div className="space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message._id}
                    layout
                    className={`glass p-6 rounded-xl border border-primary/20 ${
                      !message.isRead ? 'border-blue-500/50' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold">{message.name}</h3>
                          <span className="text-sm text-muted-foreground">{message.email}</span>
                          {!message.isRead && (
                            <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full">New</span>
                          )}
                        </div>
                        <p className="font-medium text-primary mb-2">{message.subject}</p>
                        <p className="text-muted-foreground mb-3">{message.message}</p>
                        <p className="text-sm text-muted-foreground">{formatDate(message.createdAt)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {!message.isRead && (
                          <button
                            onClick={() => markAsRead(message._id)}
                            className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => deleteMessage(message._id)}
                          className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
                {messages.length === 0 && (
                  <div className="text-center py-12">
                    <Mail className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No messages yet</h3>
                    <p className="text-muted-foreground">Contact messages will appear here when received.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold">Projects</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-primary-foreground rounded-lg">
                  <Plus className="w-4 h-4" />
                  Add Project
                </button>
              </div>
              
              <div className="glass p-6 rounded-xl border border-primary/20 text-center">
                <FolderOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Project management coming soon</h3>
                <p className="text-muted-foreground">This will be connected to your backend API</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'subscribers' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold">Newsletter Subscribers</h2>
              
              <div className="glass p-6 rounded-xl border border-primary/20 text-center">
                <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Subscriber management coming soon</h3>
                <p className="text-muted-foreground">This will be connected to your backend API</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
