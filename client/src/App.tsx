import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Landing from "./pages/Landing";
import Register from "./pages/Register";
import Catalogue from "./pages/Catalogue";
import QuoteRequest from "./pages/QuoteRequest";
import QuoteBuilder from "./pages/QuoteBuilder";
import AdminDashboard from "./pages/AdminDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import AmbassadorDashboard from "./pages/AmbassadorDashboard";
import MyQuotes from "./pages/MyQuotes";
import ProductDetail from "./pages/ProductDetail";
import PaymentDetails from "./pages/PaymentDetails";
import ShipmentTracking from "./pages/ShipmentTracking";
import { QuoteConversion } from "./pages/QuoteConversion";
import { AmbassadorCommissions } from "./pages/AmbassadorCommissions";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Landing} />
      <Route path={"/register"} component={Register} />
      <Route path={"/catalogue"} component={Catalogue} />
      <Route path={"/quote-request"} component={QuoteRequest} />
      <Route path={"/quote-builder"} component={QuoteBuilder} />
      <Route path={"/my-quotes"} component={MyQuotes} />
      <Route path={"/convert-quote"} component={QuoteConversion} />
      <Route path={"/product/:id"} component={ProductDetail} />
      <Route path={"/payment"} component={PaymentDetails} />
      <Route path={"/tracking"} component={ShipmentTracking} />
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/admin-dashboard"} component={AdminDashboard} />
      <Route path={"/dashboard"} component={CustomerDashboard} />
      <Route path={"/my-orders"} component={CustomerDashboard} />
      <Route path={"/ambassador"} component={AmbassadorDashboard} />
      <Route path={"/ambassador-dashboard"} component={AmbassadorDashboard} />
      <Route path={"/ambassador-commissions"} component={AmbassadorCommissions} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
