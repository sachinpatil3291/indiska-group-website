import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import PageLayout from '../components/PageLayout'

const allProducts = [
  { name: 'Bosch GSB 120-LI Cordless Drill Driver', category: 'Cordless Drills', price: '5,999', color: '#1e40af' },
  { name: 'Makita DF333DWYE Cordless Drill Driver', category: 'Cordless Drills', price: '6,850', color: '#0d9488' },
  { name: 'DeWalt DCD709D2T Brushless Compact Drill', category: 'Hammer Drills', price: '9,999', color: '#ca8a04' },
  { name: 'Bosch GBH 220 Rotary Hammer', category: 'Hammer Drills', price: '7,499', color: '#1e40af' },
  { name: 'Stanley FATMAX 20V Drill Kit', category: 'Combo Kits', price: '8,299', color: '#b45309' },
  { name: 'Black+Decker 12V Drill with 2 Batteries', category: 'Cordless Drills', price: '3,499', color: '#f57c00' },
  { name: 'Makita HP333DWYE Hammer Driver Drill', category: 'Hammer Drills', price: '7,850', color: '#0d9488' },
  { name: 'Milwaukee M12 FUEL Drill Driver', category: 'Cordless Drills', price: '12,499', color: '#db0032' },
  { name: 'Bosch GSR 12V-30 Professional Drill', category: 'Cordless Drills', price: '6,299', color: '#1e40af' },
]

const ToolSVG = ({ color }: { color: string }) => (
  <Box component="svg" viewBox="0 0 120 140" sx={{ width: '100%', height: '100%' }}>
    <rect x="45" y="5" width="12" height="30" rx="3" fill="#9ca3af" />
    <rect x="25" y="32" width="65" height="40" rx="8" fill={color} />
    <rect x="75" y="28" width="35" height="20" rx="4" fill="#6b7280" />
    <circle cx="45" cy="48" r="6" fill="white" opacity="0.3" />
    <rect x="32" y="72" width="24" height="42" rx="6" fill={color} opacity="0.8" />
    <rect x="28" y="100" width="32" height="14" rx="4" fill={color} opacity="0.6" />
  </Box>
)

function getBrand(name: string): string {
  const brands = ['Bosch', 'Makita', 'DeWalt', 'Stanley', 'Black+Decker', 'Milwaukee'];
  return brands.find(b => name.includes(b)) || 'Other';
}

function parsePrice(price: string): number {
  return Number(price.replace(/,/g, ''));
}

export default function SearchResults() {
  const [activeCategory, setActiveCategory] = useState('View all');
  const [brand, setBrand] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [voltage, setVoltage] = useState('');
  const [sortBy, setSortBy] = useState('default');

  const clearAll = () => {
    setActiveCategory('View all');
    setBrand('');
    setPriceMin('');
    setPriceMax('');
    setVoltage('');
    setSortBy('default');
  };

  const filtered = useMemo(() => {
    let result = [...allProducts];

    if (activeCategory !== 'View all') {
      result = result.filter(p => p.category === activeCategory);
    }
    if (brand) {
      result = result.filter(p => getBrand(p.name) === brand);
    }
    if (priceMin) {
      result = result.filter(p => parsePrice(p.price) >= Number(priceMin));
    }
    if (priceMax) {
      result = result.filter(p => parsePrice(p.price) <= Number(priceMax));
    }
    if (voltage) {
      result = result.filter(p => p.name.includes(voltage));
    }
    if (sortBy === 'price-asc') {
      result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }
    return result;
  }, [activeCategory, brand, priceMin, priceMax, voltage, sortBy]);

  const categoryList = useMemo(() => {
    const counts: Record<string, number> = {};
    allProducts.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
    return [
      { name: 'View all', count: allProducts.length },
      ...Object.entries(counts).map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const sidebarContent = (
    <>
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#273040', mb: 2 }}>
          Product categories
        </Typography>
        <Stack spacing={1.25}>
          {categoryList.map(cat => (
            <Box
              component="button"
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              sx={{
                display: 'block',
                fontSize: '14px',
                transition: 'color 0.15s',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
                ...(activeCategory === cat.name
                  ? { color: '#273040', textDecoration: 'underline', fontWeight: 500 }
                  : { color: '#6b6560', '&:hover': { color: '#273040' } }),
              }}
            >
              {cat.name}{' '}
              <Box component="span" sx={{ color: '#9c958d' }}>
                ({cat.count})
              </Box>
            </Box>
          ))}
        </Stack>
      </Box>

      <Box>
        <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#273040', mb: 2 }}>
          Filters
        </Typography>

        <Box sx={{ borderTop: '1px solid #ddd8d0', pt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
            <Box component="span" sx={{ fontSize: '14px', fontWeight: 500, color: '#273040' }}>Brand</Box>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#273040" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /></svg>
          </Box>
          <Box sx={{ position: 'relative', mb: 2.5 }}>
            <Box
              component="select"
              value={brand}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setBrand(e.target.value)}
              sx={{
                width: '100%',
                height: '44px',
                px: 2,
                pr: 5,
                borderRadius: '8px',
                border: '1px solid #d1ccc4',
                bgcolor: 'white',
                fontSize: '14px',
                color: brand ? '#273040' : '#6b6560',
                appearance: 'none',
                outline: 'none',
                transition: 'border-color 0.15s',
                cursor: 'pointer',
                fontFamily: 'inherit',
                '&:focus': { borderColor: '#9c958d' },
              }}
            >
              <option value="">Select brand</option>
              <option value="Bosch">Bosch</option>
              <option value="Makita">Makita</option>
              <option value="DeWalt">DeWalt</option>
              <option value="Stanley">Stanley</option>
              <option value="Black+Decker">Black+Decker</option>
              <option value="Milwaukee">Milwaukee</option>
            </Box>
            <Box
              component="svg"
              sx={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9c958d"
              strokeWidth="2"
            >
              <polyline points="6 9 12 15 18 9" />
            </Box>
          </Box>
        </Box>

        <Box sx={{ borderTop: '1px solid #ddd8d0', pt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
            <Box component="span" sx={{ fontSize: '14px', fontWeight: 500, color: '#273040' }}>Price range</Box>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#273040" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /></svg>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
            <Box
              component="input"
              type="number"
              placeholder="Min"
              value={priceMin}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPriceMin(e.target.value)}
              sx={{
                width: '100%',
                height: '44px',
                px: 2,
                borderRadius: '8px',
                border: '1px solid #d1ccc4',
                bgcolor: 'white',
                fontSize: '14px',
                color: '#273040',
                outline: 'none',
                fontFamily: 'inherit',
                transition: 'border-color 0.15s',
                '&::placeholder': { color: '#b5afa6' },
                '&:focus': { borderColor: '#9c958d' },
              }}
            />
            <Box component="span" sx={{ fontSize: '13px', color: '#9c958d', flexShrink: 0 }}>to</Box>
            <Box
              component="input"
              type="number"
              placeholder="Max"
              value={priceMax}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPriceMax(e.target.value)}
              sx={{
                width: '100%',
                height: '44px',
                px: 2,
                borderRadius: '8px',
                border: '1px solid #d1ccc4',
                bgcolor: 'white',
                fontSize: '14px',
                color: '#273040',
                outline: 'none',
                fontFamily: 'inherit',
                transition: 'border-color 0.15s',
                '&::placeholder': { color: '#b5afa6' },
                '&:focus': { borderColor: '#9c958d' },
              }}
            />
          </Box>
        </Box>

        <Box sx={{ borderTop: '1px solid #ddd8d0', pt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
            <Box component="span" sx={{ fontSize: '14px', fontWeight: 500, color: '#273040' }}>Voltage</Box>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#273040" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /></svg>
          </Box>
          <Box sx={{ position: 'relative', mb: 3 }}>
            <Box
              component="select"
              value={voltage}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setVoltage(e.target.value)}
              sx={{
                width: '100%',
                height: '44px',
                px: 2,
                pr: 5,
                borderRadius: '8px',
                border: '1px solid #d1ccc4',
                bgcolor: 'white',
                fontSize: '14px',
                color: voltage ? '#273040' : '#6b6560',
                appearance: 'none',
                outline: 'none',
                fontFamily: 'inherit',
                transition: 'border-color 0.15s',
                cursor: 'pointer',
                '&:focus': { borderColor: '#9c958d' },
              }}
            >
              <option value="">All voltages</option>
              <option value="12V">12V</option>
              <option value="18V">18V</option>
              <option value="20V">20V</option>
              <option value="36V">36V</option>
            </Box>
            <Box
              component="svg"
              sx={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9c958d"
              strokeWidth="2"
            >
              <polyline points="6 9 12 15 18 9" />
            </Box>
          </Box>
        </Box>

        <Box
          component="button"
          onClick={clearAll}
          sx={{
            height: '40px',
            px: 3,
            borderRadius: '8px',
            bgcolor: '#273040',
            color: 'white',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'background-color 0.15s',
            '&:hover': { bgcolor: '#1a2230' },
          }}
        >
          Clear All
        </Box>
      </Box>
    </>
  )

  return (
    <>
      {/* Breadcrumb bar */}
      <Box sx={{ bgcolor: '#f0eeeb', px: 3, pt: 2, pb: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '13px', color: '#8c8579' }}>
          <Link to="/" style={{ color: 'inherit', textDecoration: 'underline', transition: 'color 0.15s' }}>Home</Link>
          <span>/</span>
          <Link to="/products" style={{ color: 'inherit', textDecoration: 'underline', transition: 'color 0.15s' }}>Products</Link>
          <span>/</span>
          <span>Cordless Drill Machine</span>
        </Box>
        <Box sx={{ borderBottom: '1px solid #ddd8d0', mt: 2 }} />
      </Box>

      <PageLayout sidebar={sidebarContent}>
        <Box sx={{ py: 3, pr: 3 }}>
          {/* Title */}
          <Box sx={{ mb: 2.5 }}>
            <Typography
              component="h1"
              sx={{ fontSize: '32px', fontWeight: 700, color: '#273040', lineHeight: 1.25, letterSpacing: '-0.025em' }}
            >
              Parts and accessories for cordless drills
            </Typography>
            <Typography sx={{ fontSize: '15px', color: '#6b6560', mt: 1.5, maxWidth: '560px', lineHeight: 1.625 }}>
              Complete your cordless drill setup with the right accessories and get better results on every project.
            </Typography>
          </Box>

          {/* Compare & Sort */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Typography sx={{ fontSize: '13px', color: '#6b6560' }}>
              {filtered.length} result{filtered.length !== 1 ? 's' : ''}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                component="button"
                sx={{
                  height: '40px',
                  px: 2.5,
                  borderRadius: '9999px',
                  border: '1px solid #d1ccc4',
                  bgcolor: 'white',
                  fontSize: '13px',
                  color: '#273040',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  transition: 'border-color 0.15s',
                  '&:hover': { borderColor: '#9c958d' },
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 3l4 4-4 4" /><path d="M20 7H8" /><path d="M8 21l-4-4 4-4" /><path d="M4 17h12" /></svg>
                Compare
              </Box>
              <Box sx={{ position: 'relative' }}>
                <Box
                  component="select"
                  value={sortBy}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortBy(e.target.value)}
                  sx={{
                    height: '40px',
                    px: 2.5,
                    pr: 4,
                    borderRadius: '9999px',
                    border: '1px solid #d1ccc4',
                    bgcolor: 'white',
                    fontSize: '13px',
                    color: '#273040',
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    appearance: 'none',
                    outline: 'none',
                    transition: 'border-color 0.15s',
                    '&:hover': { borderColor: '#9c958d' },
                  }}
                >
                  <option value="default">Sort by</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Product grid - using CSS Grid for row-span support */}
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {/* Hero card */}
            <Box
              sx={{
                gridRow: 'span 2',
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                cursor: 'pointer',
                '&:hover .hero-tool': { transform: 'scale(1.05)' },
              }}
            >
              <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom right, #273040, #374b5f, #1a2230)' }} />
              <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.1 }}>
                <Box sx={{ width: '200px', height: '240px' }}><ToolSVG color="#60a5fa" /></Box>
              </Box>
              <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(39,48,64,0.9), transparent, transparent)' }} />
              <Box sx={{ position: 'relative', height: '100%', minHeight: '540px', p: 4, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                <Box sx={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', mb: 1 }}>Read more about</Box>
                <Typography component="h2" sx={{ fontSize: '22px', fontWeight: 700, color: 'white', lineHeight: 1.375 }}>
                  Parts and accessories for cordless drills
                </Typography>
              </Box>
            </Box>

            {/* Product cards */}
            {filtered.map(p => (
              <Box
                component={Link}
                to="#"
                key={p.name}
                sx={{
                  bgcolor: 'white',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  transition: 'all 0.3s',
                  display: 'flex',
                  flexDirection: 'column',
                  textDecoration: 'none',
                  color: 'inherit',
                  '&:hover': {
                    boxShadow: 6,
                    transform: 'translateY(-4px)',
                  },
                  '&:hover .product-tool': {
                    transform: 'scale(1.05)',
                  },
                  '&:hover .product-name': {
                    textDecoration: 'underline',
                  },
                }}
              >
                <Box sx={{ position: 'relative', bgcolor: '#fafaf8', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '200px', p: 3 }}>
                  <Box
                    component="button"
                    sx={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      width: 36,
                      height: 36,
                      borderRadius: '9999px',
                      border: '1px solid #e5e2dc',
                      bgcolor: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#b5afa6',
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                      zIndex: 10,
                      p: 0,
                      '&:hover': { color: '#273040', borderColor: '#9c958d' },
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </Box>
                  <Box className="product-tool" sx={{ width: '90px', height: '110px', transition: 'transform 0.3s' }}>
                    <ToolSVG color={p.color} />
                  </Box>
                </Box>
                <Box sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ fontSize: '12px', color: '#9c958d', fontWeight: 500, mb: 0.75 }}>{p.category}</Box>
                  <Typography className="product-name" component="h3" sx={{ fontSize: '15px', fontWeight: 700, color: '#273040', lineHeight: 1.375, flex: 1 }}>
                    {p.name}
                  </Typography>
                  <Box sx={{ mt: 2, pt: 1.5, borderTop: '1px solid #f0eeeb' }}>
                    <Box component="span" sx={{ fontSize: '15px', color: '#6b6560' }}>From </Box>
                    <Box component="span" sx={{ fontSize: '16px', fontWeight: 700, color: '#273040' }}>{'₹'}{p.price}.00</Box>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </PageLayout>
    </>
  )
}
