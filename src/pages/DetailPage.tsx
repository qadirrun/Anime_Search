import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  Chip,
  Stack,
  Divider,
  Alert,
  Paper,
  Fade,
  Skeleton
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import StarIcon from '@mui/icons-material/Star';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import TvIcon from '@mui/icons-material/Tv';
import PeopleIcon from '@mui/icons-material/People';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchAnimeById, clearSelectedAnime } from '../store/animeSlice';
import ScrollToTop from '../components/ScrollToTop';

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { selectedAnime, detailLoading, error } = useAppSelector((state) => state.anime);

  useEffect(() => {
    if (id) {
      dispatch(fetchAnimeById(Number(id)));
    }

    return () => {
      dispatch(clearSelectedAnime());
    };
  }, [id, dispatch]);

  const handleBack = () => {
    navigate('/');
  };

  if (detailLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, position: 'relative', zIndex: 1 }}>
        <Skeleton 
          variant="rounded" 
          width={150} 
          height={40} 
          sx={{ mb: 4, bgcolor: 'rgba(168, 85, 247, 0.1)' }} 
        />
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Skeleton 
              variant="rectangular" 
              height={500}
              sx={{ 
                borderRadius: 3,
                bgcolor: 'rgba(168, 85, 247, 0.1)',
              }}
            />
            <Skeleton 
              variant="rectangular" 
              height={200}
              sx={{ 
                borderRadius: 3,
                bgcolor: 'rgba(168, 85, 247, 0.1)',
                mt: 3,
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={8}>
            <Skeleton 
              variant="text" 
              width="80%" 
              height={60}
              sx={{ bgcolor: 'rgba(168, 85, 247, 0.1)', mb: 2 }}
            />
            <Skeleton 
              variant="text" 
              width="60%" 
              height={30}
              sx={{ bgcolor: 'rgba(168, 85, 247, 0.1)', mb: 3 }}
            />
            
            <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
              {[...Array(3)].map((_, i) => (
                <Skeleton 
                  key={i}
                  variant="rounded" 
                  width={100} 
                  height={32}
                  sx={{ bgcolor: 'rgba(168, 85, 247, 0.1)' }}
                />
              ))}
            </Box>
            
            <Skeleton 
              variant="rectangular" 
              height={200}
              sx={{ 
                borderRadius: 3,
                bgcolor: 'rgba(168, 85, 247, 0.1)',
                mb: 3,
              }}
            />
            
            {[...Array(3)].map((_, i) => (
              <Skeleton 
                key={i}
                variant="text" 
                width="100%" 
                height={20}
                sx={{ bgcolor: 'rgba(168, 85, 247, 0.1)', mb: 1 }}
              />
            ))}
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
        <Button variant="contained" startIcon={<ArrowBackIcon />} onClick={handleBack}>
          Back to Search
        </Button>
      </Container>
    );
  }

  if (!selectedAnime) {
    return null;
  }

  return (
    <Fade in={true} timeout={500}>
    <Container maxWidth="lg" sx={{ py: 4, position: 'relative', zIndex: 1, minHeight: '100vh' }}>
        {/* Back Button */}
        <Button 
          variant="contained" 
          startIcon={<ArrowBackIcon />} 
          onClick={handleBack}
          sx={{ 
            mb: 4,
            background: 'rgba(168, 85, 247, 0.2)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(168, 85, 247, 0.4)',
            '&:hover': {
              background: 'rgba(168, 85, 247, 0.3)',
              border: '1px solid rgba(168, 85, 247, 0.6)',
            },
          }}
        >
          Back to Search
        </Button>

        <Grid container spacing={4}>
        {/* Left Column - Image */}
        <Grid item xs={12} md={4}>
          <Card 
            sx={{ 
              position: 'relative',
              overflow: 'hidden',
              background: 'rgba(21, 26, 48, 0.6)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(168, 85, 247, 0.2)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(180deg, transparent 70%, rgba(10, 14, 39, 0.9) 100%)',
                zIndex: 1,
                pointerEvents: 'none',
              },
            }}
          >
            <CardMedia
              component="img"
              image={selectedAnime.images.jpg.large_image_url || selectedAnime.images.jpg.image_url}
              alt={selectedAnime.title}
              sx={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </Card>

          {/* Quick Stats */}
          <Paper 
            sx={{ 
              mt: 3, 
              p: 3,
              background: 'rgba(21, 26, 48, 0.7)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(168, 85, 247, 0.3)',
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
            }}
          >
            <Typography 
              variant="h6" 
              sx={{ 
                mb: 2,
                fontWeight: 700,
                background: 'linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Statistics
            </Typography>
            <Stack spacing={2.5}>
              {selectedAnime.score && (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <StarIcon sx={{ color: '#ffd93d', mr: 1.5, fontSize: 24 }} />
                    <Typography variant="body1" fontWeight={600}>Score</Typography>
                  </Box>
                  <Typography 
                    variant="h5" 
                    fontWeight="bold"
                    sx={{ color: '#ffd93d' }}
                  >
                    {selectedAnime.score}
                  </Typography>
                </Box>
              )}

              {selectedAnime.rank && (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1" fontWeight={600}>Rank</Typography>
                  <Chip
                    label={`#${selectedAnime.rank}`}
                    sx={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
                    }}
                  />
                </Box>
              )}

              {selectedAnime.popularity && (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1" fontWeight={600}>Popularity</Typography>
                  <Chip
                    label={`#${selectedAnime.popularity}`}
                    sx={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                    }}
                  />
                </Box>
              )}

              {selectedAnime.members && (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <PeopleIcon sx={{ mr: 1.5, fontSize: 24, color: 'primary.main' }} />
                    <Typography variant="body1" fontWeight={600}>Members</Typography>
                  </Box>
                  <Typography variant="h6" fontWeight="bold" color="primary.main">
                    {selectedAnime.members.toLocaleString()}
                  </Typography>
                </Box>
              )}
            </Stack>
          </Paper>
        </Grid>

        {/* Right Column - Details */}
        <Grid item xs={12} md={8}>
          {/* Title */}
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom 
            fontWeight="bold"
            sx={{
              fontSize: { xs: '2rem', md: '3rem' },
              lineHeight: 1.2,
              background: 'linear-gradient(135deg, #a855f7 0%, #c084fc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {selectedAnime.title}
          </Typography>

          {/* Alternative Titles */}
          {selectedAnime.title_english && selectedAnime.title_english !== selectedAnime.title && (
            <Typography variant="h5" sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
              {selectedAnime.title_english}
            </Typography>
          )}
          {selectedAnime.title_japanese && (
            <Typography variant="h6" sx={{ color: 'secondary.main', mb: 2, fontWeight: 500 }}>
              {selectedAnime.title_japanese}
            </Typography>
          )}

          {/* Tags */}
          <Stack direction="row" spacing={1} sx={{ my: 3, flexWrap: 'wrap', gap: 1 }}>
            {selectedAnime.type && (
              <Chip 
                icon={<TvIcon />} 
                label={selectedAnime.type}
                sx={{
                  background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  px: 1,
                }}
              />
            )}
            {selectedAnime.status && (
              <Chip 
                label={selectedAnime.status}
                sx={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  px: 1,
                }}
              />
            )}
            {selectedAnime.rating && (
              <Chip 
                label={selectedAnime.rating}
                sx={{
                  background: 'rgba(255, 215, 61, 0.2)',
                  color: '#ffd93d',
                  border: '1px solid rgba(255, 215, 61, 0.3)',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                }}
              />
            )}
          </Stack>

          <Divider sx={{ my: 3, borderColor: 'rgba(255, 107, 157, 0.2)' }} />

          {/* Information Grid */}
          <Paper 
            sx={{ 
              p: 3, 
              mb: 3,
              background: 'rgba(21, 26, 48, 0.6)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(168, 85, 247, 0.3)',
              borderRadius: 3,
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
            }}
          >
            <Grid container spacing={3}>
              {selectedAnime.episodes && (
                <Grid item xs={6} sm={4}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                    Episodes
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="primary.main">
                    {selectedAnime.episodes}
                  </Typography>
                </Grid>
              )}
              
              {selectedAnime.duration && (
                <Grid item xs={6} sm={4}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                    Duration
                  </Typography>
                  <Typography variant="h6" fontWeight="bold">
                    {selectedAnime.duration}
                  </Typography>
                </Grid>
              )}

              {selectedAnime.season && selectedAnime.year && (
                <Grid item xs={6} sm={4}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                    <CalendarTodayIcon sx={{ mr: 1, mt: 0.5, fontSize: 20, color: 'secondary.main' }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        Season
                      </Typography>
                      <Typography variant="h6" fontWeight="bold" sx={{ textTransform: 'capitalize' }}>
                        {selectedAnime.season} {selectedAnime.year}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              )}

              {selectedAnime.aired?.string && (
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                    Aired
                  </Typography>
                  <Typography variant="body1" fontWeight="600">
                    {selectedAnime.aired.string}
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Paper>

          {/* Synopsis */}
          {selectedAnime.synopsis && (
            <Box sx={{ mb: 4 }}>
              <Typography 
                variant="h5" 
                gutterBottom 
                fontWeight="bold"
                sx={{
                  mb: 2,
                  background: 'linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                📖 Synopsis
              </Typography>
              <Paper 
                sx={{ 
                  p: 3, 
                  background: 'rgba(21, 26, 48, 0.6)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  borderRadius: 3,
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
                }}
              >
                <Typography variant="body1" sx={{ lineHeight: 1.9, fontSize: '1.05rem' }}>
                  {selectedAnime.synopsis}
                </Typography>
              </Paper>
            </Box>
          )}

          {/* Background */}
          {selectedAnime.background && (
            <Box sx={{ mb: 4 }}>
              <Typography 
                variant="h5" 
                gutterBottom 
                fontWeight="bold"
                sx={{
                  mb: 2,
                  background: 'linear-gradient(135deg, #4ecdc4 0%, #ff6b9d 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                🎬 Background
              </Typography>
              <Paper 
                sx={{ 
                  p: 3, 
                  background: 'rgba(21, 26, 48, 0.6)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(168, 85, 247, 0.3)',
                  borderRadius: 3,
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
                }}
              >
                <Typography variant="body1" sx={{ lineHeight: 1.9, fontSize: '1.05rem' }}>
                  {selectedAnime.background}
                </Typography>
              </Paper>
            </Box>
          )}

          <Divider sx={{ my: 4, borderColor: 'rgba(255, 107, 157, 0.2)' }} />

          {/* Studios */}
          {selectedAnime.studios && selectedAnime.studios.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography 
                variant="h6" 
                gutterBottom 
                fontWeight="bold"
                sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}
              >
                🏢 Studios
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                {selectedAnime.studios.map((studio) => (
                  <Chip 
                    key={studio.mal_id} 
                    label={studio.name}
                    sx={{
                      background: 'rgba(168, 85, 247, 0.15)',
                      border: '1px solid rgba(168, 85, 247, 0.3)',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                    }}
                  />
                ))}
              </Stack>
            </Box>
          )}

          {/* Producers */}
          {selectedAnime.producers && selectedAnime.producers.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography 
                variant="h6" 
                gutterBottom 
                fontWeight="bold"
                sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}
              >
                🎥 Producers
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                {selectedAnime.producers.map((producer) => (
                  <Chip 
                    key={producer.mal_id} 
                    label={producer.name}
                    size="small"
                    sx={{
                      background: 'rgba(59, 130, 246, 0.15)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      fontWeight: 600,
                    }}
                  />
                ))}
              </Stack>
            </Box>
          )}

          {/* Genres */}
          {selectedAnime.genres && selectedAnime.genres.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography 
                variant="h6" 
                gutterBottom 
                fontWeight="bold"
                sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}
              >
                🎭 Genres
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                {selectedAnime.genres.map((genre) => (
                  <Chip 
                    key={genre.mal_id} 
                    label={genre.name}
                    sx={{
                      background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                    }}
                  />
                ))}
              </Stack>
            </Box>
          )}

          {/* Themes */}
          {selectedAnime.themes && selectedAnime.themes.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography 
                variant="h6" 
                gutterBottom 
                fontWeight="bold"
                sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}
              >
                🎨 Themes
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                {selectedAnime.themes.map((theme) => (
                  <Chip 
                    key={theme.mal_id} 
                    label={theme.name}
                    sx={{
                      background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                    }}
                  />
                ))}
              </Stack>
            </Box>
          )}

          {/* Demographics */}
          {selectedAnime.demographics && selectedAnime.demographics.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography 
                variant="h6" 
                gutterBottom 
                fontWeight="bold"
                sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}
              >
                👥 Demographics
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                {selectedAnime.demographics.map((demo) => (
                  <Chip 
                    key={demo.mal_id} 
                    label={demo.name}
                    sx={{
                      background: 'rgba(255, 215, 61, 0.2)',
                      color: '#ffd93d',
                      border: '1px solid rgba(255, 215, 61, 0.3)',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                    }}
                  />
                ))}
              </Stack>
            </Box>
          )}
        </Grid>
      </Grid>
      
      {/* Scroll to Top Button */}
      <ScrollToTop />
    </Container>
    </Fade>
  );
};

export default DetailPage;

