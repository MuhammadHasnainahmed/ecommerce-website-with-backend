import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, Search, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

// Geometric pattern background component
const PatternBackground = () => (
  <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden z-0">
     <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="mughal-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
           <path d="M20 0L40 20L20 40L0 20Z" fill="none" stroke="currentColor" strokeWidth="1"/>
           <circle cx="20" cy="20" r="5" fill="none" stroke="currentColor" strokeWidth="1"/>
        </pattern>
      </defs>
      <rect x="0" y="0" width="100%" height="100%" fill="url(#mughal-pattern)" />
    </svg>
  </div>
);

export function Header() {
  const navigate = useNavigate();

  // ⭐ STEP 1: LocalStorage se user nikalain
  const savedUser = localStorage.getItem("user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  // ⭐ STEP 2: Logout function
  const handleLogout = () => {
    // Step 1: Clear user from localStorage
    localStorage.removeItem("user");
    
    // Step 2: Navigate to login page with replace to prevent back navigation
    navigate('/', { replace: true });
    
    // Step 3: Reload page to reset all auth states and protected routes
    window.location.reload();
  };

  return (
    <header className="relative bg-[var(--color-primary)] text-[var(--color-primary-foreground)] shadow-lg z-50">
      <PatternBackground />
      <div className="container mx-auto px-4 py-4 relative z-10 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
            <h1 className="text-2xl md:text-3xl font-bold font-display tracking-wider">
              BAZAAR
            </h1>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <Link to="/" className="hover:text-[var(--color-accent)] transition-colors">Home</Link>
          <Link to="/products" className="hover:text-[var(--color-accent)] transition-colors">Shop</Link>
          <Link to="/about" className="hover:text-[var(--color-accent)] transition-colors">About</Link>
          
          {/* ⭐ STEP 3: Admin Link (Condition ke saath) ⭐ */}
          {user && (user.role === 'admin' || user.role === 'superadmin') && (
            <Link 
              to="/admin/add-product" 
              className="text-[var(--color-accent)] font-bold hover:underline transition-all"
            >
              + Add Product
            </Link>
          )}

          {/* ⭐ Manage Users Link (Only for Superadmin) ⭐ */}
          {user && user.role === 'superadmin' && (
            <Link 
              to="/admin/manage-users" 
              className="text-[var(--color-accent)] font-bold hover:underline transition-all"
            >
              👥 Manage Users
            </Link>
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-[var(--color-primary-foreground)] hover:bg-white/10 hover:text-[var(--color-accent)]">
                <Search className="w-5 h-5" />
            </Button>
            
            <Link to="/cart">
                <Button variant="ghost" size="icon" className="text-[var(--color-primary-foreground)] hover:bg-white/10 hover:text-[var(--color-accent)] relative">
                    <ShoppingCart className="w-5 h-5" />
                    <span className="absolute top-0 right-0 h-4 w-4 bg-[var(--color-accent)] text-[var(--color-accent-foreground)] text-[10px] flex items-center justify-center rounded-full font-bold">
                        0
                    </span>
                </Button>
            </Link>

            {/* ⭐ STEP 4: User Profile aur Logout Button ⭐ */}
            {user ? (
                 <div className="flex items-center gap-2">
                    <span className="text-xs hidden lg:inline-block opacity-80">Hi, {user.name}</span>
                    <Link to="/account">
                        <Button variant="ghost" size="icon" className="text-[var(--color-primary-foreground)] hover:bg-white/10">
                            <User className="w-5 h-5" />
                        </Button>
                    </Link>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={handleLogout}
                      className="text-red-300 hover:text-red-500 hover:bg-white/10"
                    >
                        <LogOut className="w-5 h-5" />
                    </Button>
                 </div>
            ) : (
                <div className="hidden md:flex items-center gap-2">
                    <Link to="/login">
                        <Button variant="ghost" className="text-[var(--color-primary-foreground)] hover:bg-white/10 hover:text-[var(--color-accent)]">Login</Button>
                    </Link>
                     <Link to="/signup">
                        <Button variant="accent" size="sm" className="font-bold">Sign Up</Button>
                    </Link>
                </div>
            )}

             <Button variant="ghost" size="icon" className="md:hidden text-[var(--color-primary-foreground)]">
                <Menu className="w-6 h-6" />
            </Button>
        </div>
      </div>
    </header>
  );
}