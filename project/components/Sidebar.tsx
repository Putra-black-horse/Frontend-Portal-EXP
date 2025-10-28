'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Grid3X3, User, Shield, Building2, Headphones, ShoppingBag, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { icon: Grid3X3, label: 'Produk', href: '/produk' },
  { icon: User, label: 'Akun Anda', href: '/akun-anda' },
  { icon: Shield, label: 'Keamanan', href: '/keamanan' },
  { icon: Building2, label: 'Perusahaan', href: '/perusahaan' },
  { icon: Headphones, label: 'Support Center', href: '/support-center' },
  { icon: ShoppingBag, label: 'Marketplace', href: '/marketplace' },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function Sidebar({ isOpen = true, onClose, isCollapsed = false, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <div className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 min-h-screen bg-white border-r border-gray-200 flex flex-col transition-all duration-300 lg:translate-x-0 shadow-lg lg:shadow-none",
        isOpen ? "translate-x-0" : "-translate-x-full",
        isCollapsed ? "lg:w-20" : "lg:w-64",
        "w-64"
      )}>
        <div className="p-6 border-b border-gray-200 relative">
          <div className="flex items-center justify-between">
            <div className={cn(
              "flex items-center gap-3 transition-all duration-300",
              isCollapsed && "lg:justify-center lg:w-full"
            )}>
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
                <div className="w-4 h-4 border-2 border-white rounded-full" />
              </div>
              <span className={cn(
                "font-semibold text-lg transition-all duration-300",
                isCollapsed && "lg:hidden"
              )}>
                Portal
              </span>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <button
            onClick={onToggleCollapse}
            className={cn(
              "hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border border-gray-300 rounded-full items-center justify-center shadow-md hover:shadow-lg hover:bg-blue-50 hover:border-blue-400 transition-all duration-300 group",
              "hover:scale-110"
            )}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-blue-600 transition-colors" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-gray-600 group-hover:text-blue-600 transition-colors" />
            )}
          </button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all duration-200 relative group',
                  isActive
                    ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-600 shadow-sm'
                    : 'text-gray-700 hover:bg-gray-50 hover:shadow-sm',
                  isCollapsed && 'lg:justify-center lg:px-0'
                )}
                title={isCollapsed ? item.label : undefined}
              >
                <div className={cn(
                  "flex items-center justify-center transition-transform duration-200",
                  "group-hover:scale-110",
                  isCollapsed && "lg:w-full"
                )}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={cn(
                  "text-sm font-medium transition-all duration-300",
                  isCollapsed && "lg:hidden"
                )}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-r-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className={cn(
          "p-4 border-t border-gray-200 bg-gradient-to-br from-gray-50 to-white",
          isCollapsed && "lg:px-2"
        )}>
          <div className={cn(
            "flex items-center gap-3 p-3 rounded-xl bg-blue-50 border border-blue-100",
            isCollapsed && "lg:flex-col lg:gap-2 lg:p-2"
          )}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className={cn(
              "flex-1 min-w-0 transition-all duration-300",
              isCollapsed && "lg:hidden"
            )}>
              <p className="text-sm font-semibold text-gray-900 truncate">User Account</p>
              <p className="text-xs text-gray-600 truncate">user@example.com</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
