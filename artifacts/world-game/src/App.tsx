import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import WorldGamePage from "@/pages/WorldGamePage";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WorldGamePage />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
