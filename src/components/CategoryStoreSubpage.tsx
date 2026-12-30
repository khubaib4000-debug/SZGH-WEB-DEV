import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CornerDownRight,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
  FolderTree,
} from 'lucide-react';
import {
  ProductCategory,
  ProductItem,
  HERO_CATEGORIES,
  IOBoardOption,
  OFFICIAL_SUBCATEGORY_GROUPS,
  SubcategoryGroup,
  resolveOfficialSubcategory,
} from '../data/products';
import { ProductCard } from './ProductCard';

const ITEMS_PER_PAGE = 9;

interface CategoryStoreSubpageProps {
  category: ProductCategory | 'All';
  selectedSubcategory?: string | null;
  onChangeSubcategory?: (
    subcategory: string | null,
    targetCategory?: ProductCategory | 'All'
  ) => void;
  products: ProductItem[];
  onChangeCategory: (category: ProductCategory | 'All') => void;
  onBackToMain: () => void;
  onAddToCart: (
    product: ProductItem,
    quantity?: number,
    selectedIOBoard?: IOBoardOption
  ) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const CategoryStoreSubpage: React.FC<CategoryStoreSubpageProps> = ({
  category,
  selectedSubcategory = null,
  onChangeSubcategory,
  products,
  onChangeCategory,
  onBackToMain,
  onAddToCart,
  onSelectProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>(
    'default'
  );
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [localSubcategory, setLocalSubcategory] = useState<string | null>(
    selectedSubcategory
  );
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [mobileTreeOpen, setMobileTreeOpen] = useState<boolean>(false);

  useEffect(() => {
    setLocalSubcategory(selectedSubcategory);
    if (selectedSubcategory) {
      const parentGroup = OFFICIAL_SUBCATEGORY_GROUPS.find((g) =>
        g.subcategories.some(
          (s) => s.toLowerCase() === selectedSubcategory.toLowerCase()
        )
      );
      setSelectedGroupId(parentGroup ? parentGroup.id : null);
    } else {
      setSelectedGroupId(null);
    }
  }, [selectedSubcategory]);

  const activeSubcat =
    onChangeSubcategory !== undefined ? selectedSubcategory : localSubcategory;

  const handleSelectSubcategory = (
    subcat: string | null,
    targetCat?: ProductCategory | 'All',
    groupId?: string | null
  ) => {
    setSelectedGroupId(groupId ?? null);
    if (onChangeSubcategory) {
      onChangeSubcategory(subcat, targetCat);
    } else {
      setLocalSubcategory(subcat);
      if (targetCat && targetCat !== category) {
        onChangeCategory(targetCat);
      }
    }
    setCurrentPage(1);
    setMobileTreeOpen(false);
  };

  const handleSelectSubcategoryGroup = (group: SubcategoryGroup) => {
    // Clicking a group header (e.g. "Spindle Servo Motors and Drivers") filters to that group's category and all subcategories in that group
    if (selectedGroupId === group.id && !activeSubcat) {
      setSelectedGroupId(null);
      handleSelectSubcategory(null, 'All', null);
      return;
    }
    if (onChangeSubcategory) {
      onChangeSubcategory(null, group.category);
    } else {
      setLocalSubcategory(null);
      onChangeCategory(group.category);
    }
    setSelectedGroupId(group.id);
    setCurrentPage(1);
    setMobileTreeOpen(false);
  };

  // Reset to Page 1 whenever category, subcategory, group, search query, or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [category, activeSubcat, selectedGroupId, searchQuery, sortBy]);

  const currentCategoryMeta =
    category === 'All'
      ? {
          id: 'All' as const,
          number: 'ALL',
          title: 'All Industrial Equipment',
          shortSubtitle: 'CNC System · Servo & Stepper Motors · CNC Machine · Robots',
          bannerDescription:
            'Browse by official SZGH main categories and subcategories with multi-axis selection tabs and 6 products per page.',
          image: HERO_CATEGORIES[0].image,
        }
      : HERO_CATEGORIES.find((c) => c.id === category) || HERO_CATEGORIES[0];

  // Groups visible in the top quick-filter bar for the active category
  const visibleGroupsForActiveCategory = useMemo(() => {
    if (category === 'All') return OFFICIAL_SUBCATEGORY_GROUPS;
    return OFFICIAL_SUBCATEGORY_GROUPS.filter((g) => g.category === category);
  }, [category]);

  // Count how many merged products belong to each subcategory (including seriesVariants)
  const subcategoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of products) {
      if (item.seriesVariants && item.seriesVariants.length > 0) {
        const distinctSubcats = new Set(
          item.seriesVariants.map((sv) =>
            resolveOfficialSubcategory({
              ...item,
              subcategory: sv.subcategory,
              modelNumber: sv.modelNumber,
              title: sv.title,
              description: sv.description,
            })
          )
        );
        if (item.matchedServoDrivers && item.matchedServoDrivers.length > 0) {
          distinctSubcats.add('Servo Driver');
        }
        for (const sub of distinctSubcats) {
          counts[sub] = (counts[sub] || 0) + 1;
        }
      } else {
        const resolved = resolveOfficialSubcategory(item);
        counts[resolved] = (counts[resolved] || 0) + 1;
      }
    }
    return counts;
  }, [products]);

  const activeGroupObj = useMemo(
    () =>
      selectedGroupId
        ? OFFICIAL_SUBCATEGORY_GROUPS.find((g) => g.id === selectedGroupId) || null
        : null,
    [selectedGroupId]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products
      .filter((item) => {
        const matchesCat = category === 'All' || item.category === category;
        if (!matchesCat) return false;

        const itemSubcat = resolveOfficialSubcategory(item);
        const seriesSubcats =
          item.seriesVariants && item.seriesVariants.length > 0
            ? item.seriesVariants.map((sv) =>
                resolveOfficialSubcategory({
                  ...item,
                  subcategory: sv.subcategory,
                  modelNumber: sv.modelNumber,
                  title: sv.title,
                  description: sv.description,
                })
              )
            : [itemSubcat];
        if (item.matchedServoDrivers && item.matchedServoDrivers.length > 0) {
          seriesSubcats.push('Servo Driver');
        }

        // If a specific subcategory is selected, match it against the item or any of its seriesVariants
        if (activeSubcat) {
          const matchesSubcat = seriesSubcats.some(
            (s) => s.toLowerCase() === activeSubcat.toLowerCase()
          );
          if (!matchesSubcat) {
            return false;
          }
        } else if (activeGroupObj) {
          const inGroup = seriesSubcats.some((itemSub) =>
            activeGroupObj.subcategories.some(
              (s) => s.toLowerCase() === itemSub.toLowerCase()
            )
          );
          if (!inGroup) return false;
        }

        if (!q) return true;
        const axisMatches = item.axisVariants?.some(
          (v) =>
            v.modelNumber.toLowerCase().includes(q) ||
            v.axisLabel.toLowerCase().includes(q) ||
            v.title.toLowerCase().includes(q)
        );
        const seriesMatches = item.seriesVariants?.some(
          (sv) =>
            sv.modelNumber.toLowerCase().includes(q) ||
            sv.modelButtonLabel.toLowerCase().includes(q) ||
            sv.title.toLowerCase().includes(q) ||
            sv.description.toLowerCase().includes(q) ||
            sv.axisVariants?.some(
              (av) =>
                av.modelNumber.toLowerCase().includes(q) ||
                av.axisLabel.toLowerCase().includes(q)
            )
        );
        const driverMatches = item.matchedServoDrivers?.some(
          (drv) =>
            drv.modelNumber.toLowerCase().includes(q) ||
            drv.label.toLowerCase().includes(q) ||
            drv.spec.toLowerCase().includes(q)
        );
        return (
          Boolean(driverMatches) ||
          item.modelNumber.toLowerCase().includes(q) ||
          (item.baseModelNumber || '').toLowerCase().includes(q) ||
          (item.seriesClubName || '').toLowerCase().includes(q) ||
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          itemSubcat.toLowerCase().includes(q) ||
          Boolean(axisMatches) ||
          Boolean(seriesMatches)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return 0;
      });
  }, [products, category, activeSubcat, activeGroupObj, searchQuery, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, safeCurrentPage]);

  const handleGoToPage = (page: number) => {
    const target = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-[#F4F5F7] dark:bg-[#0A0D12] pb-20">
      {/* Sub-Page Top Bar & Direct Search Header */}
      <div className="relative bg-white dark:bg-[#0E131C] border-b border-slate-200/90 dark:border-slate-800/90 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 cnc-blueprint-grid opacity-55" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-4 sm:space-y-5">
          {/* Top Row: Back Button + Category Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToMain}
              className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0052A3] hover:bg-[#003F80] text-white text-xs sm:text-[13px] font-semibold tracking-wide transition-colors cursor-pointer shadow-2xs"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Back to Home</span>
            </button>

            {/* Quick Category Switcher (Touch-Scrollable on Mobile) */}
            <div className="w-full sm:w-auto flex items-center gap-1.5 p-1 rounded-lg bg-[#ECEFF3] dark:bg-[#0A0D12] border border-slate-200/90 dark:border-slate-800 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => {
                  handleSelectSubcategory(null, 'All', null);
                  setSearchQuery('');
                }}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  category === 'All' && !activeSubcat && !selectedGroupId
                    ? 'bg-[#0052A3] text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#0D1117] dark:hover:text-white'
                }`}
              >
                All Equipment <span className="font-mono-tabular opacity-85">({products.length})</span>
              </button>
              {HERO_CATEGORIES.map((cat) => {
                const isActive = cat.id === category;
                const catCount = products.filter(
                  (p) => p.category === cat.id
                ).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      handleSelectSubcategory(null, cat.id, null);
                      setSearchQuery('');
                    }}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#0052A3] text-white shadow-2xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-[#0D1117] dark:hover:text-white'
                    }`}
                  >
                    {cat.title} <span className="font-mono-tabular opacity-85">({catCount})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Banner Title & Warranty Guarantee */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
              <img
                src={currentCategoryMeta.image}
                alt={currentCategoryMeta.title}
                referrerPolicy="no-referrer"
                className="w-16 h-14 sm:w-24 sm:h-20 rounded-lg object-contain bg-[#F4F5F7] dark:bg-[#0A0D12] border border-slate-200/90 dark:border-slate-800 p-1.5 shrink-0 shadow-2xs"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-mono-tabular font-bold uppercase tracking-[0.12em] text-[#0052A3] dark:text-[#3B8BFF]">
                  SZGH PAKISTAN · {currentCategoryMeta.number}.{' '}
                  {currentCategoryMeta.title.toUpperCase()}
                  {activeGroupObj ? ` · ${activeGroupObj.groupTitle.toUpperCase()}` : ''}
                  {activeSubcat ? ` · ${activeSubcat.toUpperCase()}` : ''} · PAGE{' '}
                  {safeCurrentPage} OF {totalPages}
                </div>
                <h1 className="font-display text-xl sm:text-3xl font-bold text-[#0D1117] dark:text-white tracking-[-0.025em] mt-0.5">
                  {activeSubcat
                    ? activeSubcat
                    : activeGroupObj
                      ? activeGroupObj.groupTitle
                      : category === 'All'
                        ? 'Complete Industrial Catalog'
                        : currentCategoryMeta.title}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5 max-w-2xl">
                  {currentCategoryMeta.bannerDescription}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 text-xs font-semibold text-emerald-800 dark:text-emerald-400 shrink-0 self-start lg:self-center">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>1 Year Official SZGH Warranty</span>
            </div>
          </div>

          {/* Prominent Top Search Bar for Model No. or Subcategory */}
          <div className="p-3 sm:p-3.5 rounded-xl bg-[#ECEFF3]/90 dark:bg-[#0A0D12] border border-slate-200/90 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${
                  activeSubcat || currentCategoryMeta.title
                } by Model No. (e.g., SZGH-880TC, SZGH-CNC1000MDb, T600, VMC850)...`}
                aria-label="Search desired products by model number or description"
                className="w-full pl-10 sm:pl-11 pr-10 py-2.5 rounded-lg border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-[#11161F] text-xs sm:text-sm text-[#0D1117] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0052A3] dark:focus:border-[#3B8BFF] shadow-2xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-slate-500 hidden sm:inline" />
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as 'default' | 'price-asc' | 'price-desc'
                  )
                }
                aria-label="Sort products by price"
                className="w-full sm:w-auto px-3.5 py-2.5 rounded-lg border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-[#11161F] text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#0052A3] dark:focus:border-[#3B8BFF] cursor-pointer"
              >
                <option value="default">Sort: Default Order</option>
                <option value="price-asc">Price: Low to High (PKR)</option>
                <option value="price-desc">Price: High to Low (PKR)</option>
              </select>
            </div>
          </div>

          {/* User-Friendly Subcategory Pills Bar for Active Category (Touch-Scrollable on Mobile) */}
          <div className="pt-0.5 flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap pb-1 sm:pb-0">
            <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mr-1 shrink-0">
              <FolderTree className="w-3.5 h-3.5 text-[#C86D1F] dark:text-[#D9822B]" />
              <span>Subcategories:</span>
            </span>
            <button
              type="button"
              onClick={() => handleSelectSubcategory(null, category, null)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                !activeSubcat && !selectedGroupId
                  ? 'bg-[#C86D1F] border-[#C86D1F] text-white'
                  : 'bg-white dark:bg-[#11161F] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#0052A3] dark:hover:border-[#3B8BFF]'
              }`}
            >
              All in {category === 'All' ? 'Catalog' : currentCategoryMeta.title}
            </button>

            {visibleGroupsForActiveCategory.map((group) =>
              group.subcategories.map((subcat) => {
                const isSelected =
                  activeSubcat?.toLowerCase() === subcat.toLowerCase();
                const count = subcategoryCounts[subcat] || 0;
                return (
                  <button
                    key={subcat}
                    type="button"
                    onClick={() =>
                      handleSelectSubcategory(
                        isSelected ? null : subcat,
                        group.category,
                        group.id
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#0052A3] border-[#0052A3] text-white font-semibold'
                        : 'bg-white dark:bg-[#11161F] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#0052A3] hover:text-[#0052A3] dark:hover:border-[#3B8BFF] dark:hover:text-[#3B8BFF]'
                    }`}
                  >
                    <span>{subcat}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono-tabular font-semibold ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-[#ECEFF3] dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area: Left Official Subcategory Directory Tree + Right Product Grid */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Mobile Collapsible Directory Toggle Button (< lg) */}
        <div className="lg:hidden mb-4">
          <button
            type="button"
            onClick={() => setMobileTreeOpen((prev) => !prev)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-[#0D121B] text-white text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <FolderTree className="w-4 h-4 text-[#D9822B]" />
              <span>
                {mobileTreeOpen
                  ? 'Hide Category & Subcategory Directory'
                  : 'Browse All Categories & Subcategories'}
              </span>
            </span>
            <span className="px-2 py-0.5 rounded bg-white/10 text-[11px] font-mono-tabular">
              {mobileTreeOpen ? 'Close ▲' : 'Open ▼'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT SIDEBAR: Official SZGH Category & Subcategory Tree */}
          <aside
            className={`${
              mobileTreeOpen ? 'block' : 'hidden'
            } lg:block lg:col-span-3 bg-white dark:bg-[#11161F] rounded-xl border border-slate-200/90 dark:border-slate-800/90 cnc-card-surface overflow-hidden lg:sticky lg:top-24`}
          >
            <div className="px-4 py-3.5 bg-[#0D121B] text-white flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <FolderTree className="w-4 h-4 text-[#D9822B]" />
                <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.14em]">
                  Product Categories
                </span>
              </div>
              {(activeSubcat || selectedGroupId || category !== 'All') && (
                <button
                  type="button"
                  onClick={() => handleSelectSubcategory(null, 'All', null)}
                  className="text-[11px] font-mono-tabular font-semibold text-[#3B8BFF] hover:text-sky-300 cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80 p-3 space-y-3">
              {OFFICIAL_SUBCATEGORY_GROUPS.map((group) => {
                const isGroupSelected =
                  selectedGroupId === group.id ||
                  (category === group.category &&
                    OFFICIAL_SUBCATEGORY_GROUPS.filter(
                      (g) => g.category === group.category
                    ).length === 1);
                const groupTotal = group.subcategories.reduce(
                  (sum, s) => sum + (subcategoryCounts[s] || 0),
                  0
                );

                return (
                  <div key={group.id} className="pt-2.5 first:pt-0">
                    <button
                      type="button"
                      onClick={() => handleSelectSubcategoryGroup(group)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                        isGroupSelected && !activeSubcat
                          ? 'bg-[#C86D1F]/10 text-[#0D1117] dark:text-white font-bold'
                          : 'text-slate-900 dark:text-slate-100 hover:bg-[#F4F5F7] dark:hover:bg-slate-800/60 font-semibold'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <CornerDownRight className="w-3.5 h-3.5 text-[#C86D1F] dark:text-[#D9822B] shrink-0 stroke-[2.5]" />
                        <span className="font-display text-xs sm:text-[13px] leading-snug">
                          {group.groupTitle}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono-tabular px-1.5 py-0.5 rounded bg-[#ECEFF3] dark:bg-[#0A0D12] text-slate-600 dark:text-slate-400 font-bold shrink-0">
                        {groupTotal}
                      </span>
                    </button>

                    <div className="mt-1 ml-3 pl-2.5 border-l border-slate-200 dark:border-slate-800 space-y-1">
                      {group.subcategories.map((subcat) => {
                        const isSubActive =
                          activeSubcat?.toLowerCase() === subcat.toLowerCase();
                        const subCount = subcategoryCounts[subcat] || 0;

                        return (
                          <button
                            key={subcat}
                            type="button"
                            onClick={() =>
                              handleSelectSubcategory(
                                isSubActive ? null : subcat,
                                group.category,
                                group.id
                              )
                            }
                            className={`w-full group flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-left text-xs transition-colors cursor-pointer ${
                              isSubActive
                                ? 'bg-[#0052A3] dark:bg-[#2B7FFF] text-white font-semibold shadow-2xs'
                                : 'text-slate-600 dark:text-slate-400 hover:text-[#0D1117] dark:hover:text-white hover:bg-[#F4F5F7] dark:hover:bg-slate-800/60'
                            }`}
                          >
                            <div className="flex items-start gap-1.5 min-w-0">
                              <ChevronRight
                                className={`w-3.5 h-3.5 mt-0.5 shrink-0 transition-transform ${
                                  isSubActive
                                    ? 'text-white translate-x-0.5'
                                    : 'text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200'
                                }`}
                              />
                              <span className="leading-snug">{subcat}</span>
                            </div>
                            <span
                              className={`text-[10px] font-mono-tabular px-1.5 py-0.5 rounded shrink-0 ${
                                isSubActive
                                  ? 'bg-white/20 text-white font-bold'
                                  : 'text-slate-400 dark:text-slate-500'
                              }`}
                            >
                              {subCount}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* RIGHT MAIN PRODUCT GRID (9 Columns) */}
          <div className="lg:col-span-9">
            {/* Active Filter Breadcrumb & Count Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 mb-5 bg-white dark:bg-[#11161F] px-4 py-3 rounded-lg border border-slate-200/90 dark:border-slate-800/90">
              <div className="flex flex-wrap items-center gap-2">
                <span>
                  Showing{' '}
                  <strong className="font-mono-tabular text-[#0D1117] dark:text-white">
                    {filteredProducts.length === 0
                      ? 0
                      : (safeCurrentPage - 1) * ITEMS_PER_PAGE + 1}
                    –
                    {Math.min(
                      safeCurrentPage * ITEMS_PER_PAGE,
                      filteredProducts.length
                    )}
                  </strong>{' '}
                  of{' '}
                  <strong className="font-mono-tabular text-[#0D1117] dark:text-white">
                    {filteredProducts.length}
                  </strong>{' '}
                  product(s)
                </span>

                {(activeSubcat || activeGroupObj) && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0052A3]/10 dark:bg-[#3B8BFF]/15 text-[#0052A3] dark:text-[#3B8BFF] font-semibold text-xs">
                    <span>
                      {activeSubcat || activeGroupObj?.groupTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectSubcategory(null, category, null)}
                      title="Clear subcategory filter"
                      className="hover:text-red-500 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                )}
              </div>

              <span className="font-mono-tabular font-semibold text-[#0052A3] dark:text-[#3B8BFF]">
                PAGE {safeCurrentPage} / {totalPages}
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="p-12 text-center bg-white dark:bg-[#11161F] rounded-xl border border-slate-200/90 dark:border-slate-800/90">
                <h3 className="font-display text-base font-bold text-[#0D1117] dark:text-white">
                  No products matched your current filter
                  {activeSubcat ? ` in "${activeSubcat}"` : ''}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">
                  Try clearing the subcategory filter or search query to view all equipment.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    handleSelectSubcategory(null, 'All', null);
                  }}
                  className="px-4 py-2 rounded-md bg-[#0052A3] hover:bg-[#003F80] text-white text-xs font-semibold cursor-pointer"
                >
                  Show All Equipment
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginatedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={onAddToCart}
                      onSelectProduct={onSelectProduct}
                      activeSubcategory={activeSubcat}
                    />
                  ))}
                </div>

                {/* Automatic Multi-Page Pagination Bar */}
                {totalPages > 1 && (
                  <div className="mt-10 pt-6 border-t border-slate-200/90 dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-xs text-slate-600 dark:text-slate-400 font-mono-tabular">
                      PAGE{' '}
                      <strong className="text-[#0D1117] dark:text-white">
                        {safeCurrentPage}
                      </strong>{' '}
                      OF{' '}
                      <strong className="text-[#0D1117] dark:text-white">
                        {totalPages}
                      </strong>{' '}
                      ({ITEMS_PER_PAGE} PER PAGE)
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleGoToPage(safeCurrentPage - 1)}
                        disabled={safeCurrentPage <= 1}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md bg-[#0052A3] hover:bg-[#003F80] text-xs font-semibold text-white disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Previous</span>
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (pageNum) => {
                          const isCurrent = pageNum === safeCurrentPage;
                          return (
                            <button
                              key={pageNum}
                              type="button"
                              onClick={() => handleGoToPage(pageNum)}
                              className={`px-3.5 py-2 rounded-md text-xs font-mono-tabular font-semibold transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'bg-[#C86D1F] text-white'
                                  : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11161F] text-slate-700 dark:text-slate-300 hover:border-[#0052A3] hover:text-[#0052A3] dark:hover:border-[#3B8BFF] dark:hover:text-[#3B8BFF]'
                              }`}
                            >
                              {pageNum}
                            </button>
                          );
                        }
                      )}

                      <button
                        type="button"
                        onClick={() => handleGoToPage(safeCurrentPage + 1)}
                        disabled={safeCurrentPage >= totalPages}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md bg-[#0052A3] hover:bg-[#003F80] text-xs font-semibold text-white disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
