import { Search, Bell, User, LogOut, Settings, LayoutDashboard, UserCog, Users, Shield } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";

interface User {
  id: string;
  name: string;
  email: string;
  isSuperuser: boolean;
  avatar?: string;
}

interface HeaderProps {
  user: User;
  onNotificationClick: () => void;
  onLogout: () => void;
  onSwitchRole?: () => void;
}

export const Header = ({ user, onNotificationClick, onLogout, onSwitchRole }: HeaderProps) => {
  const navigate = useNavigate();
  
  const handleProfileClick = () => {
    navigate('/profile');
  };
  
  const handleAdminDashboard = () => {
    navigate('/dashboard/admin');
  };
  
  const handleUserDashboard = () => {
    navigate('/dashboard');
  };
  return (
    <header className="h-16 border-b bg-card px-6 flex items-center justify-between">
      {/* Logo - only show when no sidebar or sidebar is collapsed */}
      <div className="flex items-center lg:hidden">
        <span className="text-xl font-bold text-foreground">
          GREEDYGAME<sup className="text-xs">®</sup>
        </span>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search"
            className="pl-9"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onNotificationClick}
          className="relative"
        >
          <Bell className="h-5 w-5" />
          <div className="absolute -top-1 -right-1 h-3 w-3 bg-primary rounded-full"></div>
        </Button>

        {/* Profile dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="p-0 h-auto">
              <Avatar className="h-8 w-8">
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} />
                <AvatarFallback>
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72">
            <DropdownMenuLabel className="p-4">
              <div className="flex items-center space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  <div className="flex items-center mt-1">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${user.isSuperuser ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                      {user.isSuperuser ? (
                        <>
                          <Shield className="h-3 w-3 mr-1" />
                          Admin
                        </>
                      ) : 'User'}
                    </span>
                  </div>
                </div>
              </div>
            </DropdownMenuLabel>
            
            <DropdownMenuSeparator />
            
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={handleProfileClick}>
                <User className="mr-2 h-4 w-4" />
                <span>My Profile</span>
              </DropdownMenuItem>
              
              {user.isSuperuser && (
                <>
                  <DropdownMenuItem onClick={handleAdminDashboard}>
                    <LayoutDashboard className="mr-2 h-4 w-4 text-purple-600" />
                    <span>Admin Dashboard</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Users className="mr-2 h-4 w-4 text-blue-600" />
                    <span>Manage Users</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4 text-amber-600" />
                    <span>Admin Settings</span>
                  </DropdownMenuItem>
                </>
              )}
              
              {onSwitchRole && (
                <DropdownMenuItem onClick={onSwitchRole}>
                  <UserCog className="mr-2 h-4 w-4 text-green-600" />
                  <span>Switch to {user.isSuperuser ? 'User' : 'Admin'} View</span>
                </DropdownMenuItem>
              )}
            </DropdownMenuGroup>
            
            <DropdownMenuSeparator />
            
            <DropdownMenuItem onClick={onLogout} className="text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};