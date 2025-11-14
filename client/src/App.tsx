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

// Greensboro area Pages

// Guilford County Location Pages
import {
  GreensboroPage,
  DowntownGreensboroPage,
  EastGreensboroPage,
  NorthGreensboroPage,
  SouthGreensboroPage,
  WestGreensboroPage,
  HighPointPage,
  JamestownPage,
  KernersvillePage,
  OakRidgePage,
  ArchdalePage,
  GibsonvillePage,
  PleasantGardenPage,
  StokesdalePage,
  SummerfieldPage,
  WhitsettPage,
  SedaliaPage,
  WinstonSalemPage,
  BurlingtonPage,
  ElonPage,
  ForestOaksPage,
  McLeansvillePage
} from "@/pages/locations/GreensboroLocationPages";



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
            
            {/* Guilford County Pages - Top Routes */}
            <Route path="/high-point-golf-carts" component={HighPointPage} />
            <Route path="/winston-salem-golf-carts" component={WinstonSalemPage} />
            <Route path="/burlington-golf-carts" component={BurlingtonPage} />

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

            {/* Guilford County Municipality Pages - All locations */}
            <Route path="/greensboro-golf-carts" component={GreensboroPage} />
            <Route path="/downtown-greensboro-golf-carts" component={DowntownGreensboroPage} />
            <Route path="/east-greensboro-golf-carts" component={EastGreensboroPage} />
            <Route path="/north-greensboro-golf-carts" component={NorthGreensboroPage} />
            <Route path="/south-greensboro-golf-carts" component={SouthGreensboroPage} />
            <Route path="/west-greensboro-golf-carts" component={WestGreensboroPage} />
            <Route path="/high-point-golf-carts" component={HighPointPage} />
            <Route path="/jamestown-golf-carts" component={JamestownPage} />
            <Route path="/kernersville-golf-carts" component={KernersvillePage} />
            <Route path="/oak-ridge-golf-carts" component={OakRidgePage} />
            <Route path="/archdale-golf-carts" component={ArchdalePage} />
            <Route path="/gibsonville-golf-carts" component={GibsonvillePage} />
            <Route path="/pleasant-garden-golf-carts" component={PleasantGardenPage} />
            <Route path="/stokesdale-golf-carts" component={StokesdalePage} />
            <Route path="/summerfield-golf-carts" component={SummerfieldPage} />
            <Route path="/whitsett-golf-carts" component={WhitsettPage} />
            <Route path="/sedalia-golf-carts" component={SedaliaPage} />
            <Route path="/winston-salem-golf-carts" component={WinstonSalemPage} />
            <Route path="/burlington-golf-carts" component={BurlingtonPage} />
            <Route path="/elon-golf-carts" component={ElonPage} />
            <Route path="/forest-oaks-golf-carts" component={ForestOaksPage} />
            <Route path="/mcleansville-golf-carts" component={McLeansvillePage} />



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