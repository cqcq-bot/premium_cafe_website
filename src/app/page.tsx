import { AppShell } from "@/components/layout/app-shell";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/navigation/site-header";
import { BrandStory } from "@/components/sections";
import { CustomerExperience } from "@/components/experience";
import { SiteFooter } from "@/components/navigation/site-footer";

export default function Home() {
  return <AppShell header={<SiteHeader />} footer={<SiteFooter />}><Hero /><BrandStory /><CustomerExperience /></AppShell>;
}
