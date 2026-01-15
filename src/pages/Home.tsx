import React, { useState, useEffect, useCallback } from "react";
import { Col, Layout, Row } from "antd";
import Header from "../components/Header";
import { Footer } from "../components/Footer";
import OutputTabs from "../components/OutputTabs";
import HistoryDrawer from "../components/HistoryDrawer";
import Loader from "../components/Loader";
import { generateTestCases } from "../services/aiService";
import type {
  AITestCaseResponse,
  FeatureFormValues,
  HistoryItem,
  AIServiceError,
} from "../types/ai";
import "./Home.css";
import { FeatureForm } from "../components/FeatureForm";

const { Content } = Layout;

// Key for localStorage - keeps history across sessions
const HISTORY_STORAGE_KEY = "ai-qa-helper-history";

const MAX_HISTORY_ITEMS = 5;

// =============================================================================
// LOCAL STORAGE HELPERS
// =============================================================================

/**
 * Loads history from localStorage
 * Parses JSON and handles errors gracefully
 */
function loadHistoryFromStorage(): HistoryItem[] {
  try {
    const stored = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as HistoryItem[];
  } catch {
    console.error("Failed to load history from storage");
    return [];
  }
}

/**
 * Saves history to localStorage
 */
function saveHistoryToStorage(history: HistoryItem[]): void {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  } catch {
    console.error("Failed to save history to storage");
  }
}

const Home: React.FC = () => {
  // Current AI response to display
  const [response, setResponse] = useState<AITestCaseResponse | null>(null);

  // Loading state during API calls
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Error state for displaying error messages
  const [error, setError] = useState<string | null>(null);

  // History of previous generations
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Controls history drawer visibility
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);


  // ==========================================================================
  // EFFECTS
  // ==========================================================================

  /**
   * Load history from localStorage on component mount
   */
  useEffect(() => {
    const loadedHistory = loadHistoryFromStorage();
    setHistory(loadedHistory);
  }, []);

  /**
   * Handles form submission and AI generation
   */
  const handleSubmit = useCallback(
    async (values: FeatureFormValues): Promise<void> => {
      setError(null);
      setIsLoading(true);

      try {
        const aiResponse = await generateTestCases(values.featureDescription);
        setResponse(aiResponse);

        const historyItem: HistoryItem = {
          id: Date.now().toString(),
          featureDescription: values.featureDescription,
          response: aiResponse,
          timestamp: new Date(),
        };

        setHistory((prevHistory) => {
          const newHistory = [historyItem, ...prevHistory];
          const limitedHistory = newHistory.slice(0, MAX_HISTORY_ITEMS);
          saveHistoryToStorage(limitedHistory);
          return limitedHistory;
        });
      } catch (err) {
        const serviceError = err as AIServiceError;
        setError(serviceError.message || "An unexpected error occurred");
        setResponse(null);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * Handles selecting a history item
   */
  const handleSelectHistoryItem = useCallback((item: HistoryItem): void => {
    setResponse(item.response);
    setError(null);
  }, []);

  /**
   * Handles deleting a history item
   */
  const handleDeleteHistoryItem = useCallback((id: string): void => {
    setHistory((prevHistory) => {
      const newHistory = prevHistory.filter((item) => item.id !== id);
      saveHistoryToStorage(newHistory);
      return newHistory;
    });
  }, []);

  /**
   * Handles clearing all history
   */
  const handleClearHistory = useCallback((): void => {
    setHistory([]);
    saveHistoryToStorage([]);
  }, []);

  /**
   * Handles opening history drawer
   */
  const handleHistoryClick = useCallback((): void => {
    setIsHistoryOpen(true);
  }, []);

  /**
   * Handles closing history drawer
   */
  const handleHistoryClose = useCallback((): void => {
    setIsHistoryOpen(false);
  }, []);

  /**
   * Handles clearing error
   */
  const handleErrorClose = useCallback((): void => {
    setError(null);
  }, []);

  return (
    <Layout className="home-wrapper">
      <Loader isLoading={isLoading} />
      <Header
        historyCount={history.length}
        onHistoryClick={handleHistoryClick}
      />

      <Content className="home-content">
        <Row gutter={[16, 16]}>
          <Col span={10}>
            <FeatureForm onSubmit={handleSubmit} isLoading={isLoading} error={error} onClose={handleErrorClose} />
          </Col>

          <Col span={14} className="home-output-column">
            <OutputTabs response={response} />
          </Col>
        </Row>
      </Content>

      <Footer />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={handleHistoryClose}
        history={history}
        onSelectItem={handleSelectHistoryItem}
        onDeleteItem={handleDeleteHistoryItem}
        onClearHistory={handleClearHistory}
      />
    </Layout>
  );
};

export default Home;
