
import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Topic } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  BookOpen, 
  Star, 
  Users, 
  Pencil, 
  Settings, 
  ChevronDown, 
  ShieldCheck, 
  Edit, 
  Wrench,
  UserCog
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/components/ui/use-toast';

interface TopicHeaderProps {
  topic: Topic;
  isAdmin?: boolean;
  activeModule?: number;
  activeLesson?: number;
  onToggleAdmin?: () => void;
}

const TopicHeader: React.FC<TopicHeaderProps> = ({ 
  topic,
  isAdmin = false,
  activeModule,
  activeLesson,
  onToggleAdmin
}) => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isUserAdmin, setIsUserAdmin] = useState(false);
  
  // Check if user is admin on component mount and when localStorage changes
  useEffect(() => {
    const checkAdminStatus = () => {
      const userJson = localStorage.getItem('user');
      if (userJson) {
        try {
          const userData = JSON.parse(userJson);
          setIsUserAdmin(userData.role === 'admin');
        } catch (e) {
          console.error('Error parsing user data:', e);
          setIsUserAdmin(false);
        }
      }
    };
    
    // Check admin status initially
    checkAdminStatus();
    
    // Set up an event listener for storage changes
    window.addEventListener('storage', checkAdminStatus);
    
    // Cleanup
    return () => {
      window.removeEventListener('storage', checkAdminStatus);
    };
  }, []);

  // Toggle between admin and student roles
  const toggleAdminRole = () => {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      const userData = JSON.parse(userJson);
      // Toggle role
      const newRole = userData.role === 'admin' ? 'student' : 'admin';
      userData.role = newRole;
      localStorage.setItem('user', JSON.stringify(userData));
      
      // Update state
      setIsUserAdmin(newRole === 'admin');
      
      toast({
        title: newRole === 'admin' ? "Admin access granted" : "Switched to student role",
        description: newRole === 'admin' ? "You are now an admin for testing purposes" : "You are now a regular student user",
      });
      
      // Reload page to update UI based on new role
      setTimeout(() => window.location.reload(), 500);
    } else {
      // Create a new user object if none exists
      const newUser = {
        id: 'test-user-id',
        email: 'test@example.com',
        firstName: 'Test',
        lastName: 'User',
        role: 'admin'
      };
      localStorage.setItem('user', JSON.stringify(newUser));
      setIsUserAdmin(true);
      
      toast({
        title: "Admin access granted",
        description: "You are now an admin for testing purposes",
      });
      
      // Reload page to update UI based on new role
      setTimeout(() => window.location.reload(), 500);
    }
  };

  // Check if admin access is available (either from user prop or from localStorage)
  const showAdminOptions = isUserAdmin || (user && user.role === 'admin');

  if (!showAdminOptions) {
    return (
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 justify-between">
            <div className="flex items-center gap-2">
              {topic.level && (
                <Badge variant="outline" className="capitalize">
                  {topic.level}
                </Badge>
              )}
              {topic.category && (
                <Badge variant="secondary" className="capitalize">
                  {topic.category}
                </Badge>
              )}
            </div>
            
            <Button 
              variant={isUserAdmin ? "secondary" : "outline"}
              size="sm" 
              onClick={toggleAdminRole}
              className="flex items-center gap-2"
            >
              <UserCog className="h-4 w-4" />
              {isUserAdmin ? "Switch to Student" : "Switch to Admin"}
            </Button>
          </div>
          <h1 className="text-3xl font-bold">{topic.title}</h1>
          <p className="text-muted-foreground max-w-4xl">
            {topic.description}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {topic.duration && (
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{topic.duration}</span>
            </div>
          )}
          
          {topic.author && (
            <div className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              <span>By {topic.author}</span>
            </div>
          )}
          
          {topic.rating && (
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>{topic.rating} Rating</span>
            </div>
          )}
          
          {topic.enrollmentCount && (
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{topic.enrollmentCount.toLocaleString()} Enrolled</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {topic.level && (
              <Badge variant="outline" className="capitalize">
                {topic.level}
              </Badge>
            )}
            {topic.category && (
              <Badge variant="secondary" className="capitalize">
                {topic.category}
              </Badge>
            )}
          </div>
          <h1 className="text-3xl font-bold">{topic.title}</h1>
          <p className="text-muted-foreground max-w-4xl">
            {topic.description}
          </p>
        </div>
        
        {showAdminOptions ? (
          <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                className={cn(
                  "flex items-center gap-2", 
                  isDropdownOpen && "bg-primary/10 border-primary/20"
                )}
              >
                <ShieldCheck className="h-4 w-4" />
                Admin Tools
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem asChild>
                <Link 
                  to={`/course-management/${id}`} 
                  className="flex items-center cursor-pointer"
                >
                  <Wrench className="mr-2 h-4 w-4" />
                  Manage Course
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={onToggleAdmin} 
                className="flex items-center cursor-pointer"
              >
                <Pencil className="mr-2 h-4 w-4" />
                {isAdmin ? "Exit Admin Mode" : "Enter Admin Mode"}
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={toggleAdminRole}
                className="flex items-center cursor-pointer"
              >
                <UserCog className="mr-2 h-4 w-4" />
                {isUserAdmin ? "Switch to Student" : "Switch to Admin"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button 
            variant={isUserAdmin ? "secondary" : "outline"}
            size="sm" 
            onClick={toggleAdminRole}
            className="flex items-center gap-2"
          >
            <UserCog className="h-4 w-4" />
            {isUserAdmin ? "Switch to Student" : "Switch to Admin"}
          </Button>
        )}
      </div>
      
      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        {topic.duration && (
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{topic.duration}</span>
          </div>
        )}
        
        {topic.author && (
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            <span>By {topic.author}</span>
          </div>
        )}
        
        {topic.rating && (
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>{topic.rating} Rating</span>
          </div>
        )}
        
        {topic.enrollmentCount && (
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{topic.enrollmentCount.toLocaleString()} Enrolled</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopicHeader;
