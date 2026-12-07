import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "@/components/layout/app-shell";
import { useThemeEffect } from "@/hooks/use-theme-effect";
import { HomePage } from "@/pages/home-page";
import { PlaygroundPage } from "@/pages/playground-page";
import { PlaceholderPage } from "@/pages/placeholder-page";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});

function ThemedApp() {
  useThemeEffect();
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="playground" element={<PlaygroundPage />} />
        <Route
          path="documents"
          element={
            <PlaceholderPage
              title="Documents"
              description="Ingest plain text, Markdown, and manual entries. View ingestion status, chunk counts, and errors."
            />
          }
        />
        <Route
          path="index"
          element={
            <PlaceholderPage
              title="Vector index"
              description="Explore chunks, run standalone semantic search, and validate chunking without calling the LLM."
            />
          }
        />
        <Route
          path="evaluations"
          element={
            <PlaceholderPage
              title="Evaluations"
              description="Run bundled test cases and compare retrieval metrics across strategies and configurations."
            />
          }
        />
        <Route
          path="architecture"
          element={
            <PlaceholderPage
              title="Architecture"
              description="End-to-end RAG pipeline, technology choices, and observability model."
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ThemedApp />
      </BrowserRouter>
    </QueryClientProvider>
  );
}