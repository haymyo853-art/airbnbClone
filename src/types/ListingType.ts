export interface ListingItem {
  id: string;
  title: string;
  image: string;
  images?: string[];
  pricePerStay: number;
  nights: number;
  rating: string;
  isGuestFavorite?: boolean;
  isFavorite?: boolean;
  locationLabel?:string;
  specsLabel?:string;
}