import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  TextField,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActionArea,
  Typography,
  Box,
  Pagination,
  CircularProgress,
  Alert,
  Chip,
  Stack,
  Fade,
  Grow,
  InputAdornment,
  IconButton,
  Tooltip
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { searchAnime, setSearchQuery } from '../store/animeSlice';
import { useDebounce } from '../hooks/useDebounce';
import SkeletonCard from '../components/SkeletonCard';
import ScrollToTop from '../components/ScrollToTop';

const SearchPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const { searchResults, loading, error, currentPage, totalPages, searchQuery } = useAppSelector(
    (state) => state.anime
  );

  const [inputValue, setInputValue] = useState(searchQuery);
  const [isFocused, setIsFocused] = useState(false);
  const debouncedSearchQuery = useDebounce(inputValue, 250);

  // Popular search suggestions
  const popularSearches = ['Naruto', 'One Piece', 'Attack on Titan', 'Demon Slayer', 'My Hero Academia', 'Death Note'];

  // Effect for debounced search
  useEffect(() => {
    if (debouncedSearchQuery.trim()) {
      dispatch(setSearchQuery(debouncedSearchQuery));
      dispatch(searchAnime({ query: debouncedSearchQuery, page: 1 }));
    }
  }, [debouncedSearchQuery, dispatch]);

  // Handle page change
  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    if (searchQuery.trim()) {
      dispatch(searchAnime({ query: searchQuery, page: value }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handle anime card click
  const handleAnimeClick = (animeId: number) => {
    navigate(`/anime/${animeId}`);
  };

  // Handle clear search
  const handleClear = () => {
    setInputValue('');
  };

  // Handle popular search click
  const handlePopularSearch = (query: string) => {
    setInputValue(query);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4, position: 'relative', zIndex: 1 }}>
      {/* Search Header */}
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Typography 
          variant="h3" 
          component="h1" 
          gutterBottom 
          fontWeight="bold"
          sx={{
            background: 'linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            mb: 2,
            fontSize: { xs: '2rem', md: '3rem' },
          }}
        >
          ANIME UNIVERSE
        </Typography>
        <Typography 
          variant="h6" 
          color="text.secondary" 
          sx={{ 
            mb: 4,
            fontWeight: 400,
            letterSpacing: '0.5px',
          }}
        >
          Discover your next favorite anime
        </Typography>

        {/* Search Input */}
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search anime... (e.g., Naruto, One Piece, Attack on Titan)"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'primary.main', fontSize: 28 }} />
              </InputAdornment>
            ),
            endAdornment: inputValue && (
              <InputAdornment position="end">
                <Tooltip title="Clear search">
                  <IconButton onClick={handleClear} size="small" sx={{ color: 'text.secondary' }}>
                    <ClearIcon />
                  </IconButton>
                </Tooltip>
              </InputAdornment>
            ),
          }}
          sx={{ 
            maxWidth: 700, 
            mx: 'auto',
            '& .MuiOutlinedInput-root': {
              fontSize: '1.1rem',
              padding: '8px 16px',
            },
          }}
        />

        {/* Popular Searches - Show when focused and no input */}
        {isFocused && !inputValue && (
          <Fade in={isFocused}>
            <Box sx={{ maxWidth: 700, mx: 'auto', mt: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <TrendingUpIcon sx={{ fontSize: 20, color: 'primary.main' }} />
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  Popular Searches
                </Typography>
              </Box>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                {popularSearches.map((search) => (
                  <Chip
                    key={search}
                    label={search}
                    onClick={() => handlePopularSearch(search)}
                    sx={{
                      background: 'rgba(168, 85, 247, 0.1)',
                      border: '1px solid rgba(168, 85, 247, 0.3)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      '&:hover': {
                        background: 'rgba(168, 85, 247, 0.2)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  />
                ))}
              </Stack>
            </Box>
          </Fade>
        )}
      </Box>

      {/* Loading State with Skeleton */}
      {loading && (
        <Fade in={loading}>
          <Box>
            <Typography variant="h6" sx={{ mb: 3, textAlign: 'center', color: 'text.secondary' }}>
              <CircularProgress size={20} sx={{ mr: 1, verticalAlign: 'middle' }} />
              Searching for anime...
            </Typography>
            <Grid container spacing={3}>
              {[...Array(8)].map((_, index) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                  <SkeletonCard />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Fade>
      )}

      {/* Error State */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Results */}
      {!loading && searchResults.length > 0 && (
        <>
          <Box 
            sx={{ 
              mb: 3, 
              display: 'flex', 
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Typography 
              variant="h5" 
              sx={{ 
                fontWeight: 600,
                background: 'linear-gradient(135deg, #a855f7 0%, #c084fc 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {searchResults.length} Anime Found
            </Typography>
            <Chip 
              label={`Page ${currentPage} of ${totalPages}`}
              color="primary"
              sx={{ fontWeight: 600 }}
            />
          </Box>

          <Grid container spacing={3}>
            {searchResults.map((anime, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={anime.mal_id}>
                <Grow in={true} timeout={300 + index * 50}>
                <Card 
                  sx={{ 
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-8px) scale(1.02)',
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(180deg, transparent 60%, rgba(168, 85, 247, 0.2) 100%)',
                      opacity: 0,
                      transition: 'opacity 0.3s',
                      pointerEvents: 'none',
                      zIndex: 1,
                    },
                    '&:hover::before': {
                      opacity: 1,
                    },
                  }}
                >
                  <CardActionArea 
                    onClick={() => handleAnimeClick(anime.mal_id)}
                    sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
                  >
                    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                      <CardMedia
                        component="img"
                        height="320"
                        image={anime.images.jpg.large_image_url || anime.images.jpg.image_url}
                        alt={anime.title}
                        sx={{ 
                          objectFit: 'cover',
                          transition: 'transform 0.3s',
                          '&:hover': {
                            transform: 'scale(1.05)',
                          },
                        }}
                      />
                      {anime.score && (
                        <Box
                          sx={{
                            position: 'absolute',
                            top: 12,
                            right: 12,
                            background: 'rgba(0, 0, 0, 0.8)',
                            backdropFilter: 'blur(10px)',
                            borderRadius: '8px',
                            padding: '6px 12px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                            border: '1px solid rgba(255, 215, 61, 0.3)',
                          }}
                        >
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              fontWeight: 700,
                              color: '#ffd93d',
                              fontSize: '0.95rem',
                            }}
                          >
                            ⭐ {anime.score}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                    <CardContent sx={{ flexGrow: 1, p: 2 }}>
                      <Typography 
                        gutterBottom 
                        variant="h6" 
                        component="h2"
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          minHeight: '3.6em',
                          fontWeight: 700,
                          fontSize: '1rem',
                          lineHeight: 1.4,
                          mb: 1.5,
                        }}
                      >
                        {anime.title}
                      </Typography>
                      
                      <Stack direction="row" spacing={1} sx={{ mb: 1.5, flexWrap: 'wrap', gap: 0.5 }}>
                        {anime.type && (
                          <Chip 
                            label={anime.type} 
                            size="small" 
                            sx={{
                    background: 'rgba(59, 130, 246, 0.15)',
                    color: '#3b82f6',
                              border: '1px solid rgba(59, 130, 246, 0.3)',
                              fontWeight: 600,
                            }}
                          />
                        )}
                        {anime.episodes && (
                          <Chip 
                            label={`${anime.episodes} eps`} 
                            size="small" 
                            variant="outlined"
                            sx={{ fontWeight: 600 }}
                          />
                        )}
                      </Stack>

                      <Typography 
                        variant="body2" 
                        color="text.secondary"
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          lineHeight: 1.6,
                          fontSize: '0.875rem',
                        }}
                      >
                        {anime.synopsis || 'No description available'}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
                </Grow>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
                size="large"
                showFirstButton
                showLastButton
                sx={{
                  '& .MuiPaginationItem-root': {
                    fontWeight: 600,
                    fontSize: '1rem',
                  },
                  '& .Mui-selected': {
                    background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
                  },
                }}
              />
            </Box>
          )}
        </>
      )}

      {/* Empty State */}
      {!loading && searchResults.length === 0 && inputValue.trim() && (
        <Box 
          sx={{ 
            textAlign: 'center', 
            py: 6,
            background: 'linear-gradient(145deg, rgba(168, 85, 247, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%)',
            borderRadius: 4,
            border: '1px solid rgba(168, 85, 247, 0.3)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(circle at center, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
              pointerEvents: 'none',
            },
          }}
        >
          <Box
            component="img"
            src="/404.webp"
            alt="No results found"
            sx={{
              maxWidth: { xs: '250px', sm: '350px', md: '400px' },
              width: '100%',
              height: 'auto',
              mb: 3,
              filter: 'drop-shadow(0 8px 24px rgba(168, 85, 247, 0.4))',
              animation: 'float 3s ease-in-out infinite',
              '@keyframes float': {
                '0%, 100%': {
                  transform: 'translateY(0px)',
                },
                '50%': {
                  transform: 'translateY(-10px)',
                },
              },
            }}
          />
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 700,
              mb: 2,
              background: 'linear-gradient(135deg, #a855f7 0%, #c084fc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Not Found "{inputValue}"
          </Typography>
          {/* <Typography 
            variant="h6" 
            color="text.secondary" 
            sx={{ 
              mb: 1,
              fontWeight: 400,
            }}
          >
            "{inputValue}"
          </Typography> */}
          <Typography variant="body1" color="text.secondary" sx={{ mt: 2, maxWidth: 500, mx: 'auto', lineHeight: 1.8 }}>
            The anime you're looking for doesn't exist in our database. Try different keywords or check your spelling.
          </Typography>
        </Box>
      )}

      {/* Initial State */}
      {!loading && searchResults.length === 0 && !inputValue.trim() && (
        <Box 
          sx={{ 
            textAlign: 'center', 
            py: 12,
            background: 'rgba(59, 130, 246, 0.05)',
            borderRadius: 4,
            border: '2px dashed rgba(59, 130, 246, 0.2)',
          }}
        >
          <Box
            sx={{
              fontSize: 100,
              mb: 3,
              filter: 'drop-shadow(0 4px 12px rgba(168, 85, 247, 0.3))',
            }}
          >
            🎌
          </Box>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 700,
              mb: 2,
              background: 'linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Begin Your Anime Journey
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto', lineHeight: 1.8 }}>
            Search for any anime title above to explore detailed information, ratings, and more!
          </Typography>
        </Box>
      )}

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </Container>
  );
};

export default SearchPage;

