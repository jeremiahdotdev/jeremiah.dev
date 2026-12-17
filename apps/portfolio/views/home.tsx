import HeroBlocks from "@/components/block-scene/hero-blocks";
import PageSection from "@/components/page/page-section";
import { PageSectionVariant } from '@/types/page';
import HeroHeading from "@/components/block-scene/hero-heading";
import PageSectionContent from "@/components/page/page-section-content";
import type { Dictionary } from "@/types/dictionary";

interface HomeProps {
  dictionary: Dictionary
}

export default function Home({ dictionary }: HomeProps) {
  const $t = dictionary;

  return (
    <PageSection id={$t.home.id} variant={PageSectionVariant.Primary} className="bg-card data-[cursor-active]:cursor-none data-[cursor-active]:[&_*]:cursor-none" backdrop={<HeroBlocks />}>
      <PageSectionContent className="relative">
        <HeroHeading name={$t.home.typeHeadingEnd} />
      </PageSectionContent>
    </PageSection>
  );
}
