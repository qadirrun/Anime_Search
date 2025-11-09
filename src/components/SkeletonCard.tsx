import { Card, CardContent, Box, Skeleton } from '@mui/material';

const SkeletonCard = () => {
  return (
    <Card 
      sx={{ 
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(145deg, #1a1f3a 0%, #151a30 100%)',
        border: '1px solid rgba(168, 85, 247, 0.1)',
      }}
    >
      {/* Image Skeleton */}
      <Skeleton 
        variant="rectangular" 
        height={320}
        sx={{ 
          bgcolor: 'rgba(168, 85, 247, 0.1)',
          animation: 'pulse 1.5s ease-in-out infinite',
          '@keyframes pulse': {
            '0%, 100%': { opacity: 0.6 },
            '50%': { opacity: 0.3 },
          },
        }}
      />
      
      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        {/* Title Skeleton */}
        <Skeleton 
          variant="text" 
          width="80%" 
          height={28}
          sx={{ 
            bgcolor: 'rgba(168, 85, 247, 0.1)',
            mb: 1.5,
          }}
        />
        
        {/* Chips Skeleton */}
        <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
          <Skeleton 
            variant="rounded" 
            width={60} 
            height={24}
            sx={{ 
              bgcolor: 'rgba(168, 85, 247, 0.1)',
              borderRadius: 2,
            }}
          />
          <Skeleton 
            variant="rounded" 
            width={80} 
            height={24}
            sx={{ 
              bgcolor: 'rgba(168, 85, 247, 0.1)',
              borderRadius: 2,
            }}
          />
        </Box>
        
        {/* Description Skeleton */}
        <Skeleton 
          variant="text" 
          width="100%" 
          height={16}
          sx={{ bgcolor: 'rgba(168, 85, 247, 0.1)', mb: 0.5 }}
        />
        <Skeleton 
          variant="text" 
          width="90%" 
          height={16}
          sx={{ bgcolor: 'rgba(168, 85, 247, 0.1)', mb: 0.5 }}
        />
        <Skeleton 
          variant="text" 
          width="70%" 
          height={16}
          sx={{ bgcolor: 'rgba(168, 85, 247, 0.1)' }}
        />
      </CardContent>
    </Card>
  );
};

export default SkeletonCard;

