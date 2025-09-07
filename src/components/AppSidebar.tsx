import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  Play,
  GraduationCap,
  ChevronRight
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from './ui/sidebar';
import { Badge } from './ui/badge';
import { useGrading } from './GradingContext';

const menuItems = [
  {
    title: 'Dashboard',
    url: '/dashboard',
    icon: LayoutDashboard,
    description: 'Tổng quan hệ thống',
  },
  {
    title: 'Students',
    url: '/dashboard',
    icon: Users,
    description: 'Quản lý học sinh',
    showBadge: true,
  },
  {
    title: 'Problems',
    url: '/problems',
    icon: FileText,
    description: 'Quản lý bài tập',
  },
  {
    title: 'Settings',
    url: '/settings',
    icon: Settings,
    description: 'Cấu hình hệ thống',
  },
  {
    title: 'Run Grading',
    url: '/run-grading',
    icon: Play,
    description: 'Chấm điểm tự động',
    showStatus: true,
  },
];

export function AppSidebar() {
  const location = useLocation();
  const { students, gradingStatus } = useGrading();
  
  const totalStudents = students.length;
  const gradedStudents = students.filter(s => s.status === 'Graded').length;

  const getGradingStatusColor = () => {
    switch (gradingStatus) {
      case 'running':
        return 'bg-blue-500';
      case 'completed':
        return 'bg-green-500';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <Sidebar className="border-r">
      <SidebarHeader className="border-b bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50">
        <div className="flex items-center gap-3 px-4 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-lg">Grading System</span>
            <span className="text-xs text-muted-foreground">v1.0.0</span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-2 py-4">
        <SidebarMenu className="space-y-3">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.url || 
              (item.title === 'Students' && location.pathname.startsWith('/students/'));
            
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton 
                  asChild 
                  isActive={isActive}
                  className="group relative rounded-lg px-3 py-2.5 transition-all duration-200 hover:bg-accent/50"
                >
                  <Link to={item.url} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                        isActive 
                          ? 'bg-primary text-primary-foreground shadow-sm' 
                          : 'bg-muted group-hover:bg-muted/80'
                      }`}>
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className={`text-sm ${isActive ? 'font-medium' : ''}`}>
                          {item.title}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {item.description}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {item.showBadge && (
                        <Badge variant="secondary" className="text-xs px-2 py-0.5">
                          {gradedStudents}/{totalStudents}
                        </Badge>
                      )}
                      
                      {item.showStatus && (
                        <div className={`h-2 w-2 rounded-full ${getGradingStatusColor()}`} />
                      )}
                      
                      {isActive && (
                        <ChevronRight className="h-3 w-3 text-muted-foreground" />
                      )}
                    </div>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      
      <SidebarFooter className="border-t p-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Database: Connected</span>
          <div className="h-2 w-2 rounded-full bg-green-500" />
        </div>
        <div className="mt-2 rounded-lg bg-muted/50 p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium">Tiến độ chấm</span>
            <span className="text-xs">{Math.round((gradedStudents / totalStudents) * 100)}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-muted">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-300"
              style={{ width: `${(gradedStudents / totalStudents) * 100}%` }}
            />
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}