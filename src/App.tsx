import "./App.css";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { useArticlesQuery } from "./hooks/query/useArticlesQuery";
import { z } from "zod";
import { fetchNews, parseResponse } from "./lib/fetchNews";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Meep />
    </QueryClientProvider>
  );
}

const testSchema = z
  .object({
    id: z.string(),
    url: z.url(),
    width: z.number(),
    height: z.number(),
  })
  .array();

function Meep() {
  const { data, isLoading } = useQuery({
    queryKey: ["cat"],
    queryFn: async () => {
      return await fetchNews("https://api.thecatapi.com/v1/images/search").map(
        parseResponse(testSchema),
      );
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (data!.isErr()) {
    return (
      <div>
        <p>Error:</p>
        <pre>{JSON.stringify(data.error)}</pre>
      </div>
    );
  }

  return <div>Data: {JSON.stringify(data!.value)}</div>;
}

export default App;
