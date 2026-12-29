import React, { useState } from 'react';
import {
  ShoppingCart,
  Sun,
  Moon,
  Menu,
  X,
  Package,
  LogIn,
  LogOut,
  UserCheck,
  ShieldCheck,
  ChevronDown,
  ChevronRight,
  CornerDownRight,
  Home,
  LayoutGrid,
  Wrench,
  FolderTree,
} from 'lucide-react';
import { User } from 'firebase/auth';
import {
  ProductCategory,
  OFFICIAL_SUBCATEGORY_GROUPS,
} from '../data/products';

export type NavSection = 'home' | 'products' | 'videos' | 'application' | 'services' | 'contact';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onSelectCategorySubcategory?: (
    category: ProductCategory | 'All',
    subcategory?: string | null
  ) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  cartCount: number;
  onOpenCart: () => void;
  currentUser: User | null;
  isAdmin: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenAdminStock: () => void;
  ordersCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onSelectCategorySubcategory,
  theme,
  onToggleTheme,
  cartCount,
  onOpenCart,
  currentUser,
  isAdmin,
  onSignIn,
  onSignOut,
  onOpenAdminStock,
  ordersCount = 0,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(true);

  const navItems: { id: NavSection; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'videos', label: 'Videos' },
    { id: 'application', label: 'Retrofit Booking' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (section: NavSection, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    onNavigate(section);
    setMobileMenuOpen(false);
    setProductsMenuOpen(false);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubcategoryJump = (
    category: ProductCategory | 'All',
    subcategory: string | null = null
  ) => {
    setProductsMenuOpen(false);
    setMobileMenuOpen(false);
    if (onSelectCategorySubcategory) {
      onSelectCategorySubcategory(category, subcategory);
    } else {
      onNavigate('products');
    }
  };

  const userShortLabel =
    currentUser?.displayName?.split(' ')[0] ||
    currentUser?.email?.split('@')[0] ||
    'Account';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/95 dark:bg-[#0B0F16]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90 shadow-[0_1px_0_rgba(15,23,42,0.04),0_8px_24px_-16px_rgba(15,23,42,0.18)] dark:shadow-[0_1px_0_rgba(255,255,255,0.03),0_12px_28px_-14px_rgba(0,0,0,0.85)] transition-colors duration-200">
        {/* Precision CNC 2px Machined Cobalt-to-Copper Top Hairline */}
        <div className="h-[2px] w-full cnc-precision-bar" />
        <div className="max-w-[1360px] mx-auto px-2.5 sm:px-6 lg:px-8 h-[62px] sm:h-[78px] flex items-center justify-between gap-2 sm:gap-4 transition-colors duration-200">
          {/* Zone 1: Brand Logo & Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick('home', e)}
            className="flex items-center gap-2 sm:gap-3 min-w-0 shrink group focus:outline-none"
          >
            <div className="h-11 sm:h-14 w-auto flex items-center justify-center overflow-hidden bg-white rounded-md px-1.5 py-0.5 border border-slate-200/90 dark:border-slate-700/80 shrink-0 shadow-2xs group-hover:border-[#0052A3]/50 transition-colors">
              <img
                src="/assets/aistudio/szgh-pakistan-logo_baed6be7.png"
                alt="SZGH Pakistan - KH Enterprises Pvt Ltd Logo"
                className="h-10 sm:h-13 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm sm:text-lg font-bold tracking-[-0.02em] text-[#0D1117] dark:text-slate-50 whitespace-nowrap">
                <span>SZGH</span>{' '}
                <span className="text-[#0052A3] dark:text-[#3B8BFF]">PAKISTAN</span>
              </span>
              <span className="hidden sm:block font-mono-tabular text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 mt-1">
                CNC · SERVO · ROBOTICS
              </span>
            </div>
          </a>

          {/* Zone 2: Primary Navigation Links (with Products Subcategory Mega-Dropdown) */}
          <nav className="hidden xl:flex items-center gap-7 text-[13px] font-semibold tracking-wide">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              if (item.id === 'products') {
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setProductsMenuOpen(true)}
                    onMouseLeave={() => setProductsMenuOpen(false)}
                  >
                    <a
                      href="#products"
                      onClick={(e) => handleNavClick('products', e)}
                      className={`relative py-2.5 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        isActive
                          ? 'text-[#0052A3] dark:text-[#3B8BFF] font-bold'
                          : 'text-slate-600 hover:text-[#0D1117] dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          productsMenuOpen ? 'rotate-180 text-[#0052A3] dark:text-[#3B8BFF]' : ''
                        }`}
                      />
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0052A3] dark:bg-[#3B8BFF] rounded-full" />
                      )}
                    </a>

                    {/* Products & Subcategories Mega-Menu Dropdown */}
                    {productsMenuOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[820px] z-50">
                        <div className="bg-white dark:bg-[#11161F] border border-slate-200/95 dark:border-slate-800 rounded-xl shadow-2xl p-5 space-y-4">
                          <div className="flex items-center justify-between border-b border-slate-200/90 dark:border-slate-800 pb-3.5">
                            <div>
                              <div className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.14em] text-[#0052A3] dark:text-[#3B8BFF]">
                                Official SZGH Product Architecture
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                Select any product family or technical subcategory to filter equipment immediately
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleSubcategoryJump('All', null)}
                              className="px-4 py-2 rounded-md bg-[#0052A3] hover:bg-[#003F80] text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                            >
                              Full Catalog →
                            </button>
                          </div>

                          <div className="grid grid-cols-3 gap-4">
                            {OFFICIAL_SUBCATEGORY_GROUPS.map((group) => (
                              <div
                                key={group.id}
                                className="p-3.5 rounded-lg bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200/80 dark:border-slate-800/80 space-y-2"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleSubcategoryJump(group.category, null)
                                  }
                                  className="flex items-center gap-1.5 text-left font-display font-bold text-xs text-[#0D1117] dark:text-white hover:text-[#0052A3] dark:hover:text-[#3B8BFF] transition-colors cursor-pointer"
                                >
                                  <CornerDownRight className="w-3.5 h-3.5 text-[#C86D1F] dark:text-[#D9822B] shrink-0 stroke-[2.5]" />
                                  <span>{group.groupTitle}</span>
                                </button>
                                <ul className="space-y-1 pl-2">
                                  {group.subcategories.map((subcat) => (
                                    <li key={subcat}>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSubcategoryJump(
                                            group.category,
                                            subcat
                                          )
                                        }
                                        className="w-full flex items-start gap-1.5 py-1 text-left text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#0052A3] dark:hover:text-[#3B8BFF] transition-colors cursor-pointer group"
                                      >
                                        <ChevronRight className="w-3 h-3 mt-0.5 text-slate-400 group-hover:text-[#0052A3] dark:group-hover:text-[#3B8BFF] shrink-0" />
                                        <span className="leading-snug">{subcat}</span>
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(item.id, e)}
                  className={`relative py-2.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0052A3] dark:text-[#3B8BFF] font-bold'
                      : 'text-slate-600 hover:text-[#0D1117] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0052A3] dark:bg-[#3B8BFF] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle, Sign In / Account, Admin Portal (Admin Only), Cart & 3-Bar Navigation Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Persistent Theme Switcher */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to Titanium Light Theme'
                  : 'Switch to Gunmetal Dark Theme'
              }
              title={
                theme === 'dark'
                  ? 'Switch to Titanium Light Theme'
                  : 'Switch to Gunmetal Dark Theme'
              }
              className="flex items-center justify-center gap-1.5 h-8 w-8 sm:h-9 sm:w-auto sm:px-3 rounded-md border border-slate-200 dark:border-slate-700/90 bg-[#F4F5F7] dark:bg-[#161C26] text-slate-700 dark:text-slate-200 hover:border-[#0052A3]/50 dark:hover:border-[#3B8BFF]/50 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#D9822B] shrink-0" />
                  <span className="hidden md:inline font-mono-tabular text-[11px]">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#0052A3] shrink-0" />
                  <span className="hidden md:inline font-mono-tabular text-[11px]">Dark</span>
                </>
              )}
            </button>

            {/* Visible Sign In / Signed-In User Account Controls */}
            {!currentUser ? (
              <button
                type="button"
                onClick={onSignIn}
                title="Sign in with Google (Customers & Administrators)"
                className="flex items-center justify-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-md bg-[#0052A3] hover:bg-[#003F80] text-white text-xs sm:text-[13px] font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
              >
                <LogIn className="w-3.5 h-3.5 shrink-0" />
                <span>Sign In</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <div
                  title={`Signed in as ${currentUser.email}`}
                  className="hidden sm:flex items-center gap-1.5 h-9 px-2.5 rounded-md border border-slate-200 dark:border-slate-700/90 bg-[#F4F5F7] dark:bg-[#161C26] text-slate-800 dark:text-slate-100 text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  {isAdmin ? (
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <UserCheck className="w-4 h-4 text-[#0052A3] dark:text-[#3B8BFF]" />
                  )}
                  <span className="max-w-28 truncate">{userShortLabel}</span>
                </div>

                <button
                  type="button"
                  onClick={onSignOut}
                  title={`Sign out (${currentUser.email})`}
                  className="flex items-center justify-center gap-1 h-8 w-8 sm:h-9 sm:w-auto sm:px-2.5 rounded-md border border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#161C26] text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-500/40 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden md:inline">Sign Out</span>
                </button>
              </div>
            )}

            {/* Admin Stock & Orders Manager Button — ONLY VISIBLE WHEN SIGNED IN WITH AUTHORIZED ADMIN EMAIL */}
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdminStock}
                title="Admin Portal — Live Stock, Excel (.xlsx) & Customer Orders"
                className="relative flex items-center justify-center gap-1.5 h-8 w-8 sm:h-9 sm:w-auto sm:px-3 rounded-md border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Package className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden lg:inline">Admin</span>
                {ordersCount > 0 && (
                  <span className="hidden sm:inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded text-[11px] font-mono-tabular font-bold bg-emerald-700 text-white">
                    {ordersCount}
                  </span>
                )}
              </button>
            )}

            {/* Shopping Cart Drawer Button */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping Cart (${cartCount} items)`}
              className="relative flex items-center justify-center gap-1.5 sm:gap-2 h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-md bg-[#C86D1F] hover:bg-[#A95915] text-white text-xs sm:text-[13px] font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
            >
              <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline">Cart</span>
              <span
                className="inline-flex items-center justify-center min-w-4 sm:min-w-5 h-4 sm:h-5 px-1.5 rounded text-[10px] sm:text-xs font-mono-tabular font-bold bg-white/95 text-[#A95915]"
                aria-label={`${cartCount} items in cart`}
              >
                {cartCount}
              </span>
            </button>

            {/* 3-Bar Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="xl:hidden flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-md border border-slate-200 dark:border-slate-700 bg-[#F4F5F7] dark:bg-[#161C26] text-slate-700 dark:text-slate-200 hover:border-[#0052A3]/50 shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11161F] px-4 pt-3 pb-6 space-y-2.5 max-h-[82dvh] overflow-y-auto shadow-2xl">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              if (item.id === 'products') {
                return (
                  <div key={item.id} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href="#products"
                        onClick={(e) => handleNavClick('products', e)}
                        className={`flex-1 px-3.5 py-3 rounded-lg text-sm font-bold transition-colors ${
                          isActive
                            ? 'bg-[#0052A3]/10 dark:bg-[#3B8BFF]/15 text-[#0052A3] dark:text-[#3B8BFF]'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {item.label} (Full Catalog)
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileProductsExpanded(!mobileProductsExpanded)
                        }
                        className="px-3 py-2.5 rounded-lg bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200 dark:border-slate-800 text-xs font-bold text-[#0052A3] dark:text-[#3B8BFF] flex items-center gap-1 cursor-pointer"
                      >
                        <span>Categories</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileProductsExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {mobileProductsExpanded && (
                      <div className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200 dark:border-slate-800 space-y-3">
                        {OFFICIAL_SUBCATEGORY_GROUPS.map((group) => (
                          <div key={group.id} className="space-y-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                handleSubcategoryJump(group.category, null)
                              }
                              className="w-full flex items-center gap-2 py-1.5 text-left font-display text-xs font-bold text-[#0D1117] dark:text-white cursor-pointer"
                            >
                              <CornerDownRight className="w-3.5 h-3.5 text-[#C86D1F] dark:text-[#D9822B] shrink-0" />
                              <span>{group.groupTitle}</span>
                            </button>
                            <div className="pl-4 grid grid-cols-1 sm:grid-cols-2 gap-1">
                              {group.subcategories.map((subcat) => (
                                <button
                                  key={subcat}
                                  type="button"
                                  onClick={() =>
                                    handleSubcategoryJump(group.category, subcat)
                                  }
                                  className="w-full flex items-center gap-1.5 py-2 px-2 rounded-md text-left text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-[#11161F] hover:text-[#0052A3] dark:hover:text-[#3B8BFF] cursor-pointer"
                                >
                                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                  <span>{subcat}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(item.id, e)}
                  className={`block px-3.5 py-3 rounded-lg text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-[#0052A3]/10 dark:bg-[#3B8BFF]/15 text-[#0052A3] dark:text-[#3B8BFF]'
                      : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {!currentUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSignIn();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#0052A3] hover:bg-[#003F80] text-white text-xs font-semibold cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In with Google</span>
                </button>
              ) : (
                <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#F4F5F7] dark:bg-[#0B0F16] border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-600 dark:text-slate-300 truncate">
                    Signed in:{' '}
                    <strong className="text-slate-900 dark:text-white">
                      {currentUser.email}
                    </strong>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onSignOut();
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white dark:bg-[#11161F] border border-slate-300 dark:border-slate-700 text-xs font-bold text-red-600 dark:text-red-400 shrink-0 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}

              {/* Admin Stock & Orders Manager Button in Mobile Drawer — ONLY VISIBLE FOR AUTHORIZED ADMINS */}
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdminStock();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-xs font-bold cursor-pointer"
                >
                  <Package className="w-4 h-4" />
                  <span>Stock &amp; Orders Admin</span>
                  {ordersCount > 0 && (
                    <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded text-[11px] font-mono-tabular font-bold bg-emerald-700 text-white">
                      {ordersCount}
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Fixed Bottom Mobile Thumb-Zone Navigation Bar (Smartphone Ergonomics) */}
      <nav
        aria-label="Mobile Bottom Quick Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0B0F16]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe shadow-[0_-4px_18px_rgba(15,23,42,0.08)]"
      >
        <div className="grid grid-cols-5 items-center h-14 px-1">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`flex flex-col items-center justify-center h-full gap-0.5 transition-colors cursor-pointer ${
              activeSection === 'home' && !mobileMenuOpen
                ? 'text-[#0052A3] dark:text-[#3B8BFF] font-bold'
                : 'text-slate-500 dark:text-slate-400 font-medium'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="text-[10px] tracking-tight">Home</span>
          </button>

          <button
            type="button"
            onClick={() => handleSubcategoryJump('All', null)}
            className={`flex flex-col items-center justify-center h-full gap-0.5 transition-colors cursor-pointer ${
              activeSection === 'products' && !mobileMenuOpen
                ? 'text-[#0052A3] dark:text-[#3B8BFF] font-bold'
                : 'text-slate-500 dark:text-slate-400 font-medium'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span className="text-[10px] tracking-tight">Products</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileProductsExpanded(true);
              setMobileMenuOpen((prev) => !prev);
            }}
            className={`flex flex-col items-center justify-center h-full gap-0.5 transition-colors cursor-pointer ${
              mobileMenuOpen
                ? 'text-[#C86D1F] dark:text-[#D9822B] font-bold'
                : 'text-slate-500 dark:text-slate-400 font-medium'
            }`}
          >
            <FolderTree className="w-4 h-4 text-[#C86D1F] dark:text-[#D9822B]" />
            <span className="text-[10px] tracking-tight">Categories</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('application')}
            className={`flex flex-col items-center justify-center h-full gap-0.5 transition-colors cursor-pointer ${
              activeSection === 'application' && !mobileMenuOpen
                ? 'text-[#0052A3] dark:text-[#3B8BFF] font-bold'
                : 'text-slate-500 dark:text-slate-400 font-medium'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span className="text-[10px] tracking-tight">Retrofit</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCart();
            }}
            className="relative flex flex-col items-center justify-center h-full gap-0.5 text-slate-700 dark:text-slate-200 font-bold cursor-pointer"
          >
            <div className="relative">
              <ShoppingCart className="w-4 h-4 text-[#C86D1F] dark:text-[#D9822B]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-4 h-4 px-1 rounded bg-[#0052A3] text-white text-[9px] font-mono-tabular font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-[10px] tracking-tight">Cart</span>
          </button>
        </div>
      </nav>
    </>
  );
};

