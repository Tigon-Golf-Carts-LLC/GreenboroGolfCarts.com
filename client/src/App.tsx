import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import useScrollToTop from "@/hooks/useScrollToTop";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import InventoryPage from "@/pages/InventoryPage";
import RentalsPage from "@/pages/RentalsPage";
import ServicesPage from "@/pages/ServicesPage";
import AboutPage from "@/pages/AboutPage";
import DenagoPage from "@/pages/DenagoPage";
import EvolutionPage from "@/pages/EvolutionPage";
import VehicleDetailPage from "@/pages/VehicleDetailPage";
import ContactPage from "@/pages/ContactPage";
import ThankYouPage from "@/pages/ThankYouPage";
import ShowroomPage from "@/pages/ShowroomPage";
import NotFound from "@/pages/not-found";
import NewInventoryPage from "@/pages/NewInventoryPage";
import NewServicesPage from "@/pages/NewServicesPage";
import NewAboutPage from "@/pages/NewAboutPage";
import EcoImpactPage from "@/pages/EcoImpactPage";
import FinancingPage from "@/pages/FinancingPage";

// Raleigh area Pages

// Wake County Location Pages
import {
  RaleighPage,
  DowntownRaleighPage,
  EastRaleighPage,
  MidtownRaleighPage,
  NorthRaleighPage,
  RDUBrierCreekPage,
  SouthRaleighPage,
  WestRaleighPage,
  ApexPage,
  CaryPage,
  FuquayVarinaPage,
  GarnerPage,
  HollySpringsPage,
  KnightdalePage,
  MorrisvillePage,
  RolesvillePage,
  WakeForestPage,
  WendellPage,
  ZebulonPage,
  AngierPage,
  DurhamPage,
  ClaytonPage,
  SanfordPage,
  MorrisvilleRTPPage
} from "@/pages/locations/WakeCountyLocationPages";



import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "@/pages/TermsOfServicePage";

// Policy Pages
import TermsConditionsPage from "@/pages/policies/TermsConditionsPage";
import ReturnPolicyPage from "@/pages/policies/ReturnPolicyPage";
import DeliveryPolicyPage from "@/pages/policies/DeliveryPolicyPage";
import RentalPolicyPage from "@/pages/policies/RentalPolicyPage";
import StoragePolicyPage from "@/pages/policies/StoragePolicyPage";
import PublishingPolicyPage from "@/pages/policies/PublishingPolicyPage";
import FeedbackPolicyPage from "@/pages/policies/FeedbackPolicyPage";
import CorrectionsPolicyPage from "@/pages/policies/CorrectionsPolicyPage";
import DiversityPolicyPage from "@/pages/policies/DiversityPolicyPage";
import EthicsPolicyPage from "@/pages/policies/EthicsPolicyPage";
import StaffingReportPage from "@/pages/policies/StaffingReportPage";

// Wake County Municipality Pages - All location pages created
// Complete coverage of municipalities in Wake County, North Carolina

// Note: Individual vehicle detail pages removed - using dynamic VehicleDetailPage instead

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  return res.json();
};

queryClient.setQueryDefaults(['get'], { queryFn: ({ queryKey }) => fetcher(queryKey[0] as string) });

export default function App() {
  useScrollToTop();

  return (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main>
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/inventory" component={NewInventoryPage} />
            <Route path="/rentals" component={RentalsPage} />
            <Route path="/services" component={NewServicesPage} />
            <Route path="/about" component={NewAboutPage} />
            <Route path="/denago" component={DenagoPage} />
            <Route path="/evolution" component={EvolutionPage} />
            <Route path="/vehicle/:id" component={VehicleDetailPage} />
            <Route path="/vehicles/:id" component={VehicleDetailPage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/thank-you" component={ThankYouPage} />
            <Route path="/showroom" component={ShowroomPage} />
            <Route path="/financing" component={FinancingPage} />
            <Route path="/eco-impact" component={EcoImpactPage} />
            <Route path="/privacy" component={PrivacyPolicyPage} />
            <Route path="/terms" component={TermsOfServicePage} />
            
            {/* Wake County Pages - Top Routes */}
            <Route path="/cary-golf-carts" component={CaryPage} />
            <Route path="/apex-golf-carts" component={ApexPage} />
            <Route path="/garner-golf-carts" component={GarnerPage} />

            {/* Policy Pages */}
            <Route path="/policies/terms-conditions" component={TermsConditionsPage} />
            <Route path="/policies/return-policy" component={ReturnPolicyPage} />
            <Route path="/policies/delivery-policy" component={DeliveryPolicyPage} />
            <Route path="/policies/rental-policy" component={RentalPolicyPage} />
            <Route path="/policies/storage-policy" component={StoragePolicyPage} />
            <Route path="/policies/publishing-policy" component={PublishingPolicyPage} />
            <Route path="/policies/feedback-policy" component={FeedbackPolicyPage} />
            <Route path="/policies/corrections-policy" component={CorrectionsPolicyPage} />
            <Route path="/policies/diversity-policy" component={DiversityPolicyPage} />
            <Route path="/policies/ethics-policy" component={EthicsPolicyPage} />
            <Route path="/policies/staffing-report" component={StaffingReportPage} />

            {/* Wake County Municipality Pages - All locations */}
            <Route path="/raleigh-golf-carts" component={RaleighPage} />
            <Route path="/durham-golf-carts" component={DurhamPage} />
            <Route path="/wake-forest-golf-carts" component={WakeForestPage} />
            <Route path="/holly-springs-golf-carts" component={HollySpringsPage} />
            <Route path="/fuquay-varina-golf-carts" component={FuquayVarinaPage} />
            <Route path="/morrisville-golf-carts" component={MorrisvillePage} />
            <Route path="/knightdale-golf-carts" component={KnightdalePage} />
            <Route path="/rolesville-golf-carts" component={RolesvillePage} />
            <Route path="/wendell-golf-carts" component={WendellPage} />
            <Route path="/zebulon-golf-carts" component={ZebulonPage} />
            <Route path="/clayton-golf-carts" component={ClaytonPage} />
            <Route path="/angier-golf-carts" component={AngierPage} />
            <Route path="/north-raleigh-golf-carts" component={NorthRaleighPage} />
            <Route path="/east-raleigh-golf-carts" component={EastRaleighPage} />
            <Route path="/south-raleigh-golf-carts" component={SouthRaleighPage} />
            <Route path="/west-raleigh-golf-carts" component={WestRaleighPage} />
            <Route path="/downtown-raleigh-golf-carts" component={DowntownRaleighPage} />
            <Route path="/midtown-raleigh-golf-carts" component={MidtownRaleighPage} />
            <Route path="/rdu-brier-creek-golf-carts" component={RDUBrierCreekPage} />
            <Route path="/morrisville-rtp-golf-carts" component={MorrisvilleRTPPage} />
            <Route path="/sanford-golf-carts" component={SanfordPage} />



            {/* All vehicle detail pages handled by dynamic VehicleDetailPage component */}

            {/* 404 Page */}
            <Route component={NotFound} />
          </Switch>
        </main>
        <Footer />
        <Toaster />
      </div>
    </QueryClientProvider>
  </HelmetProvider>
  );
}