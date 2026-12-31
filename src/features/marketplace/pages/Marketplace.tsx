import { useState, useEffect } from 'react'
import { useSearch } from '@tanstack/react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { api } from '../../../lib/api'
import VendorCard from '../components/VendorCard'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ServiceCategory {
  id: string
  name: string
  description: string
}

interface Vendor {
  id: string
  businessName: string
  bio: string
  basePrice: number
  rating: number
  isVerified: boolean
  portfolioUrls: string[]
  category: { id: string; name: string }
}

export default function Marketplace() {
  const [vendors, setVendors] = useState<Vendor[]>([])
  const [categories, setCategories] = useState<ServiceCategory[]>([])
  const [loading, setLoading] = useState(true)
  const { q } = useSearch({ from: '/marketplace' })
  const [searchQuery, setSearchQuery] = useState(q ?? '')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const limit = 20

  // Load categories once
  useEffect(() => {
    api
      .get<ServiceCategory[]>('/vendors/categories')
      .then(setCategories)
      .catch(console.error)
  }, [])

  // Load vendors on filter change
  useEffect(() => {
    setLoading(true)
    const fetchVendors = async () => {
      try {
        let response: any
        if (searchQuery.trim()) {
          response = await api.get<any>(
            `/vendors/search?q=${encodeURIComponent(searchQuery)}&page=${page}&limit=${limit}`,
          )
        } else if (selectedCategory) {
          response = await api.get<any>(
            `/vendors?categoryId=${selectedCategory}&page=${page}&limit=${limit}`,
          )
        } else {
          response = await api.get<any>(`/vendors?page=${page}&limit=${limit}`)
        }
        setVendors(response.data || response)
        if (response.meta) {
          setTotalPages(response.meta.totalPages)
          setTotal(response.meta.total)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    const debounce = setTimeout(fetchVendors, 300)
    return () => clearTimeout(debounce)
  }, [searchQuery, selectedCategory, page])

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('')
    setPage(1)
  }

  const hasFilters = searchQuery || selectedCategory

  return (
    <div className="min-h-screen bg-surface font-satoshi">
      {/* Hero Section */}
      <div className="py-12 px-6 bg-yellow-normal">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl font-bold mb-2 text-violet-normal"
          >
            Find Your Perfect Vendor
          </motion.h1>
          <p className="text-sm opacity-70 mb-8 text-violet-normal">
            Browse verified professionals for your next event.
          </p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-xl mx-auto relative"
          >
            <Input
              size="lg"
              icon={<Search />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or category..."
              aria-label="Search vendors"
              className="rounded-2xl shadow-lg"
              inputClassName="rounded-2xl border-transparent pr-14"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              aria-label="Filters"
              aria-pressed={showFilters}
              className={cn(
                'absolute right-2 top-1/2 -translate-y-1/2',
                showFilters ? 'text-violet-normal' : 'text-muted-foreground',
              )}
            >
              <SlidersHorizontal />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Category Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b bg-white overflow-hidden"
          >
            <div className="max-w-4xl mx-auto px-4 py-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                <Button
                  size="sm"
                  variant={!selectedCategory ? 'primary' : 'ghost'}
                  onClick={() => setSelectedCategory('')}
                  className={cn(
                    'shrink-0 rounded-full',
                    !selectedCategory ? 'shadow-md' : 'bg-muted text-ink/70',
                  )}
                >
                  All
                </Button>
                {categories.map((cat) => (
                  <Button
                    key={cat.id}
                    size="sm"
                    variant={selectedCategory === cat.id ? 'primary' : 'ghost'}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      'shrink-0 rounded-full',
                      selectedCategory === cat.id
                        ? 'shadow-md'
                        : 'bg-muted text-ink/70',
                    )}
                  >
                    {cat.name}
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Active Filters Bar */}
        {hasFilters && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs text-muted-foreground">Filters:</span>
            {searchQuery && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-muted text-ink/70">
                "{searchQuery}"
                <Button
                  variant="ghost"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="size-4 p-0 rounded-full [&_svg]:size-3"
                >
                  <X />
                </Button>
              </span>
            )}
            {selectedCategory && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-muted text-ink/70">
                {categories.find((c) => c.id === selectedCategory)?.name}
                <Button
                  variant="ghost"
                  onClick={() => setSelectedCategory('')}
                  aria-label="Clear category"
                  className="size-4 p-0 rounded-full [&_svg]:size-3"
                >
                  <X />
                </Button>
              </span>
            )}
            <Button
              variant="link"
              size="sm"
              onClick={clearFilters}
              className="ml-2 text-muted-foreground underline"
            >
              Clear all
            </Button>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-8 h-8 border-3 rounded-full border-t-transparent border-violet-normal border-t-transparent"
            />
          </div>
        ) : vendors.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center"
          >
            <Search
              size={48}
              className="mx-auto mb-4 text-muted-foreground/60"
            />
            <h3 className="text-lg font-bold text-muted-foreground mb-1">
              No vendors found
            </h3>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters.
            </p>
          </motion.div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              <span className="font-bold text-ink/70">{total}</span> vendor
              {total !== 1 ? 's' : ''} found
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {vendors.map((v, i) => (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <VendorCard vendor={v} />
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <Button
                  variant="neutral"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="text-sm text-ink/70">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="neutral"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
