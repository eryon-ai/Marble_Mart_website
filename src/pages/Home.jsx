import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import PageTransition from '@/layouts/PageTransition';
import {
  VideoHero,
  BrandStory,
  CinematicScrollReveal,
  FeaturedCollections,
  ArchitectureShowcase,
  HorizontalGallery,
  Craftsmanship,
  GlobalImports,
  StatsGrid,
  ClientsMarquee,
  HomeProjects,
  HomeCTA,
} from '@/components/home';
import { api } from '@/services';

/**
 * Main Home index page coordinating individual page modules.
 * Expanded to offer an immersive, digital-museum luxury architecture experience.
 */
export default function Home() {
  // Fetch collections to pass to featured grids
  const { data: collections = [] } = useQuery({
    queryKey: ['collections'],
    queryFn: api.getCollections,
  });

  return (
    <PageTransition>
      <Helmet>
        <title>MARBLE MART | Sculpting Luxury Stone Slabs</title>
        <meta name="description" content="Welcome to Marble Mart. Experience an immersive architectural showcase of premium marble collections, custom villas, and Italian craftsmanship." />
      </Helmet>

      {/* 1. Fullscreen Video Hero */}
      <VideoHero />

      {/* 2. Editorial introduction block */}
      <BrandStory />

      {/* Cinematic scroll reveal transition */}
      <CinematicScrollReveal />

      {/* 3. Highlighted slabs grid */}
      <FeaturedCollections collections={collections} />

      {/* 4. Luxury Architecture Showcase */}
      <ArchitectureShowcase />

      {/* 5. Horizontal Scroll Galleries */}
      <HorizontalGallery />

      {/* 6. Marble Craftsmanship Section */}
      <Craftsmanship />

      {/* 7. Global Imports Section */}
      <GlobalImports />

      {/* 8. Happy Clients Marquee */}
      <ClientsMarquee />

      {/* 9. Luxury Statistics Counters */}
      <StatsGrid />

      {/* 9. Premium Projects Showcase */}
      <HomeProjects />

      {/* 10. Immersive Call-To-Action */}
      <HomeCTA />

    </PageTransition>
  );
}
