import type { ImageMetadata } from 'astro';
import type { MediaKey } from '../data/services';
import heroPage from '../assets/markle/hero-page.webp';
import tileInstall from '../assets/markle/tile-install.webp';
import tileWork from '../assets/markle/tile-work.webp';
import kitchenRemodel from '../assets/markle/kitchen-remodel.webp';
import kitchenHome from '../assets/markle/kitchen-home.webp';
import bathroom from '../assets/markle/bathroom-remodel.webp';
import contractor from '../assets/markle/contractor.webp';
import localBusiness from '../assets/markle/local-business.webp';
import serviceArea from '../assets/markle/service-area.webp';

export const markleImages: Record<MediaKey, ImageMetadata> = {
  heroPage,
  tileInstall,
  tileWork,
  kitchenRemodel,
  kitchenHome,
  bathroom,
  contractor,
  localBusiness,
  serviceArea,
};
