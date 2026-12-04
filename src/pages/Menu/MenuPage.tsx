import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpDown, Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../../data/bakeryData';
import { ProductCategory, SortOption } from '../../types';
import { ProductGrid } from '../../components/ProductGrid/ProductGrid';
import { PageTransition, Reveal } from '../../components/Motion/Reveal';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function MenuPage() {
  useDocumentTitle(
    'Patisserie Menu | Dazzling Brownie',
    'Browse handcrafted Belgian dark chocolate cakes, salted caramel fudge brownies, Basque cheesecakes, and luxury gift hampers.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as ProductCategory) || 'All';
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    const paramCategory = searchParams.get('category') as ProductCategory | null;
    if (paramCategory && CATEGORIES.includes(paramCategory)) {
      setSelectedCategory(paramCategory);
    } else if (!paramCategory) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (category: ProductCategory) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const filteredAndSortedProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.tastingNotes.some((note) => note.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'featured':
        default:
          return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const handleReset = () => {
    handleCategoryChange('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <PageTransition>
      {/* Editorial Header */}
      <section className="border-b border-cocoa-900/10 bg-cream-200/50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel-600">
                Freshly Baked Daily
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-cocoa-900 sm:text-5xl">
                The Patisserie Menu
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-cocoa-700 sm:text-base">
                Explore our signature chocolate tortes, crackle-top brownies, baked Basque
                cheesecakes, and bespoke gifting boxes crafted with single-origin cacao.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Controls & Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Filter Toolbar */}
        <div className="flex flex-col gap-5 rounded-3xl border border-cocoa-900/10 bg-cream-50 p-4 shadow-sm sm:p-6">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Cake categories">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                    active
                      ? 'bg-cocoa-900 text-cream-100 shadow-sm'
                      : 'bg-cream-200/70 text-cocoa-800 hover:bg-cream-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Row */}
          <div className="flex flex-col gap-3 border-t border-cocoa-900/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-500" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cakes, brownies, hazelnut, espresso..."
                aria-label="Search bakery menu"
                className="h-11 w-full rounded-full border border-cocoa-900/15 bg-cream-100 pl-11 pr-10 text-sm text-cocoa-900 placeholder:text-cocoa-500 focus:border-caramel-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-cocoa-500 hover:bg-cocoa-900/10 hover:text-cocoa-900"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
              <span className="whitespace-nowrap text-xs font-medium text-cocoa-600">
                Showing {filteredAndSortedProducts.length}{' '}
                {filteredAndSortedProducts.length === 1 ? 'creation' : 'creations'}
              </span>

              <div className="flex shrink-0 items-center gap-2">
                <ArrowUpDown className="h-4 w-4 shrink-0 text-caramel-600" />
                <label htmlFor="sort-select" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 whitespace-nowrap rounded-full border border-cocoa-900/15 bg-cream-100 px-3.5 text-xs font-medium text-cocoa-900 focus:border-caramel-500 focus:outline-none sm:h-11 sm:px-4 sm:text-sm"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10">
          <ProductGrid products={filteredAndSortedProducts} onResetFilters={handleReset} />
        </div>
      </section>
    </PageTransition>
  );
}
