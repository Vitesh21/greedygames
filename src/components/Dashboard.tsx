import { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Header } from "./dashboard/Header";
import { Sidebar } from "./dashboard/Sidebar";
import { DashboardOverview } from "./dashboard/DashboardOverview";
import { TodoList, Todo } from "./dashboard/TodoList";
import { TodoCalendar } from "./dashboard/TodoCalendar";
import { UserManagement } from "./dashboard/UserManagement";
import { AdminSettings } from "./dashboard/AdminSettings";
import { AdminDashboard } from "./dashboard/AdminDashboard";
import { NotificationDrawer } from "./dashboard/NotificationDrawer";
import { mockTodos } from "@/data/mockTodos";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export interface User {
  id: string;
  name: string;
  email: string;
  isSuperuser: boolean;
  avatar?: string;
  lastLogin?: string;
  joinDate?: string;
}

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export const Dashboard = ({ user, onLogout }: DashboardProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { switchUserRole } = useAuth();
  
  // Determine active tab from URL
  const getActiveTab = () => {
    const path = location.pathname;
    if (path.includes('/admin')) return 'admin';
    if (path.includes('/todos')) return 'todos';
    if (path.includes('/calendar')) return 'calendar';
    if (path.includes('/users')) return 'users';
    if (path.includes('/settings')) return 'settings';
    if (path.includes('/profile')) return 'profile';
    return 'dashboard';
  };

  const [activeTab, setActiveTab] = useState(getActiveTab());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notificationDrawerOpen, setNotificationDrawerOpen] = useState(false);
  const [todos, setTodos] = useState<Todo[]>(mockTodos);
  const [isAdmin, setIsAdmin] = useState(user.isSuperuser);

  // Update admin status if user prop changes
  useEffect(() => {
    setIsAdmin(user.isSuperuser);
    // Update active tab when URL changes
    setActiveTab(getActiveTab());
  }, [user.isSuperuser, location.pathname]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    navigate(`/dashboard${tab === 'dashboard' ? '' : `/${tab}`}`);
  };

  const handleSwitchRole = useCallback(() => {
    if (switchUserRole) {
      switchUserRole();
      // Toggle between admin and user dashboard
      if (isAdmin) {
        navigate('/dashboard');
      } else {
        navigate('/dashboard/admin');
      }
    }
  }, [isAdmin, navigate, switchUserRole]);

  const handleAddTodo = (newTodo: Omit<Todo, "id">) => {
    const todo: Todo = {
      ...newTodo,
      id: Date.now().toString()
    };
    setTodos(prev => [todo, ...prev]);
  };

  const handleEditTodo = (id: string, updates: Partial<Todo>) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, ...updates } : todo
    ));
  };

  const handleDeleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const handleToggleStatus = (id: string) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id
        ? { ...todo, status: todo.status === "completed" ? "upcoming" : "completed" }
        : todo
    ));
  };

  const renderContent = () => {
    // Admin-specific content
    if (isAdmin && (activeTab === 'admin' || activeTab === 'users' || activeTab === 'settings')) {
      switch (activeTab) {
        case 'admin':
          return <AdminDashboard user={user} />;
        case 'users':
          return <UserManagement />;
        case 'settings':
          return <AdminSettings />;
        default:
          return <AdminDashboard user={user} />;
      }
    }

    // Profile view (for both admin and regular users)
    if (activeTab === 'profile') {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">My Profile</h2>
            {isAdmin && (
              <Button variant="outline" onClick={() => handleTabChange('admin')}>
                Back to Admin Dashboard
              </Button>
            )}
          </div>
          
          <Card>
            <CardHeader className="border-b">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-semibold">{user.name}</h3>
                  <p className="text-muted-foreground">{user.email}</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary mt-1">
                    {isAdmin ? 'Administrator' : 'User'}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-muted-foreground">Account Information</h4>
                  <div className="space-y-1">
                    <p><span className="font-medium">Member since:</span> {user.joinDate || 'N/A'}</p>
                    <p><span className="font-medium">Last login:</span> {user.lastLogin || 'Just now'}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-muted-foreground">Account Actions</h4>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm">
                      Change Password
                    </Button>
                    <Button variant="outline" size="sm">
                      Update Profile
                    </Button>
                    {isAdmin && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={handleSwitchRole}
                      >
                        {isAdmin ? 'Switch to User View' : 'Switch to Admin View'}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    // Regular user content
    switch (activeTab) {
      case 'todos':
        return (
          <TodoList
            todos={todos}
            onAddTodo={handleAddTodo}
            onEditTodo={handleEditTodo}
            onDeleteTodo={handleDeleteTodo}
            onToggleStatus={handleToggleStatus}
          />
        );
      case 'calendar':
        return (
          <TodoCalendar
            todos={todos}
            onAddTodo={handleAddTodo}
            onEditTodo={handleEditTodo}
            onDeleteTodo={handleDeleteTodo}
            onToggleStatus={handleToggleStatus}
          />
        );
      case 'dashboard':
      default:
        return (
          <DashboardOverview 
            user={user} 
            todos={todos}
            onAddTodo={handleAddTodo}
            onEditTodo={handleEditTodo}
            onDeleteTodo={handleDeleteTodo}
            onToggleStatus={handleToggleStatus}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        isSuperuser={isAdmin}
      />
      
      <div className="flex-1 flex flex-col">
        <Header
          user={user}
          onNotificationClick={() => setNotificationDrawerOpen(true)}
          onLogout={onLogout}
          onSwitchRole={handleSwitchRole}
        />
        
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>
      
      <NotificationDrawer 
        open={notificationDrawerOpen} 
        onOpenChange={setNotificationDrawerOpen}
        todos={todos}
      />
    </div>
  );
};