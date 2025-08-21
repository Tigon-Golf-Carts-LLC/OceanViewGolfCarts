// Professional golf cart dealership background images
export const backgroundImages = [
  '/attached_assets/a-photograph-of-a-friendly-young-white-w_z2hqbOezThmLJgtJndotvQ_RZR1CFs6SnioY5_rf5kQ7Q_1755799385016.jpeg',
  '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_vltGrwpVT8CLL5Tidpo8xA_RZR1CFs6SnioY5_rf5kQ7Q_1755799385016.jpeg',
  '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_EZey4m3oRIiH-U5f9cDcjA_RZR1CFs6SnioY5_rf5kQ7Q_1755799385017.jpeg',
  '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_D0WOY2neSpGYLG1PFcPQLw_RZR1CFs6SnioY5_rf5kQ7Q_1755799385017.jpeg',
  '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_NTP9ZU6eS0CkX0WTbx4slg_5-8C265ZQD21nhuY8E3rmA_1755799385018.jpeg',
  '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_FWasfKpxRPeiVLZO8ARXPg_5-8C265ZQD21nhuY8E3rmA_1755799385018.jpeg'
];

/**
 * Get a random background image from the professional golf cart dealership collection
 * Uses a seed based on the page name for consistent but varied backgrounds
 */
export function getRandomBackgroundImage(seed?: string): string {
  if (seed) {
    // Use a simple hash of the seed for consistent random selection per page
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      const char = seed.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    const index = Math.abs(hash) % backgroundImages.length;
    return backgroundImages[index];
  } else {
    // True random selection
    const randomIndex = Math.floor(Math.random() * backgroundImages.length);
    return backgroundImages[randomIndex];
  }
}

/**
 * Create a background style object with gradient overlay and image
 */
export function createBackgroundStyle(imagePath: string): React.CSSProperties {
  console.log('Creating background style for:', imagePath);
  return {
    backgroundImage: `linear-gradient(rgba(14, 46, 85, 0.8), rgba(29, 78, 216, 0.8)), url('${imagePath}')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
}