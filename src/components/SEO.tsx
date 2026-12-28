import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

const SEO = ({ 
  title = "Denel Travel and Tour - Your Gateway to Global Opportunities",
  description = "Expert visa processing, student applications, flight booking and tour packages. Connecting you to the world with professional travel consultancy services.",
  keywords = "visa processing, Ghana tours, travel agency, student visa, flight booking, Cape Coast Castle, Kakum National Park, Mole National Park, heritage tours, safari tours",
  image = "https://deneltravelandtour.com/lovable-uploads/b9fc0818-7c66-4bfb-8088-f0720bf04751.png",
  url = "https://deneltravelandtour.com/",
  type = "website"
}: SEOProps) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={url} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      
      {/* Twitter Card */}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

export default SEO;