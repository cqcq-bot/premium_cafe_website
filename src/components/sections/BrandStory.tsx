import { CustomerMoments } from "./CustomerMoments";
import { CraftsmanshipSection } from "./CraftsmanshipSection";
import { FeaturedMenu } from "./FeaturedMenu";
import { PhilosophySection } from "./PhilosophySection";
import { SignatureCollection } from "./SignatureCollection";

export function BrandStory() {
  return <><SignatureCollection /><PhilosophySection /><CraftsmanshipSection /><FeaturedMenu /><CustomerMoments /></>;
}
