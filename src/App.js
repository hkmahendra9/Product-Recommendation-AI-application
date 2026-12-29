
import React, { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate
} from "react-router-dom";

import sampleData from "./aiData/sampleData.json";
import productData from "./aiData/sampleProductData.json";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import FeedbackModal from "./components/FeedbackModal";
import History from "./components/History";

// MAIN CHAT PAGE
function ChatPage({ theme, toggleTheme }) {

  const navigate = useNavigate();

  // CHAT STATES
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [stage, setStage] = useState("product");
  const [selectedProduct, setSelectedProduct] = useState("");

  // PREVENT DUPLICATE SAVING
  const [hasSavedCurrentConversation, setHasSavedCurrentConversation] =
    useState(false);

  // INDIVIDUAL FEEDBACK STATES
  const [feedbackTarget, setFeedbackTarget] = useState(null);
  const [feedbackType, setFeedbackType] = useState("");
  const [feedbackText, setFeedbackText] = useState("");
  const [selectedRating, setSelectedRating] = useState(0);

  // OVERALL FEEDBACK STATES
  const [overallRating, setOverallRating] = useState(0);
  const [overallComment, setOverallComment] = useState("");
  const [overallSubmitted, setOverallSubmitted] = useState(false);

  // LOAD INDIVIDUAL FEEDBACK
  const [responseFeedback, setResponseFeedback] = useState(() => {
    try {
      const saved = localStorage.getItem("responseFeedback");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // LOAD SAVED CONVERSATIONS
  const [savedConversations, setSavedConversations] = useState(() => {
    try {
      const saved = localStorage.getItem("savedConversations");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // PERSIST INDIVIDUAL FEEDBACK
  useEffect(() => {
    localStorage.setItem(
      "responseFeedback",
      JSON.stringify(responseFeedback)
    );
  }, [responseFeedback]);

  // PERSIST CONVERSATIONS
  useEffect(() => {
    localStorage.setItem(
      "savedConversations",
      JSON.stringify(savedConversations)
    );
  }, [savedConversations]);

  // AVAILABLE PRODUCTS
  const products = [
    "Jeans",
    "Smartphone",
    "Laptop",
    "T-Shirt"
  ];

  // ADD MESSAGE
  function addMessage(sender, text) {

    const newMessage = {
      id: Date.now() + Math.random(),
      sender,
      text
    };

    setMessages(previous => [
      ...previous,
      newMessage
    ]);
  }

  // HANDLE PRODUCT SELECTION
  function handleProductClick(product) {
    handleQuestion(product);
  }

  // HANDLE QUESTION AND RECOMMENDATIONS
  function handleQuestion(question) {

    const userQuestion = question.trim();

    if (!userQuestion) {
      return;
    }

    addMessage("user", userQuestion);
    setInput("");

    // STEP 1: PRODUCT SELECTION
    if (stage === "product") {

      const foundProduct = sampleData.find(item =>
        item.question.toLowerCase() === userQuestion.toLowerCase()
      );

      if (!foundProduct) {
        addMessage(
          "bot",
          "Sorry, I did not understand your query!"
        );
        return;
      }

      setSelectedProduct(foundProduct.question);

      addMessage("bot", foundProduct.response);

      setStage("budget");

      return;
    }

    // STEP 2: BUDGET SELECTION
    if (stage === "budget") {

      const searchQuestion =
        `${selectedProduct} ${userQuestion}`
          .toLowerCase()
          .replace(/\s+/g, " ")
          .trim();

      const foundRecommendation = productData.find(item =>
        item.question.toLowerCase()
          .replace(/\s+/g, " ")
          .trim() === searchQuestion
      );

      if (!foundRecommendation) {
        addMessage(
          "bot",
          "Sorry, I did not understand your query!"
        );
        return;
      }

      addMessage(
        "bot",
        foundRecommendation.response.join("\n")
      );

      setStage("completed");

      return;
    }

    // UNKNOWN STAGE
    addMessage(
      "bot",
      "Sorry, I did not understand your query!"
    );
  }

  // HANDLE FORM SUBMISSION
  function handleSubmit(event) {
    event.preventDefault();
    handleQuestion(input);
  }

  // SAVE CURRENT CONVERSATION
  function saveConversation() {

    if (messages.length === 0) {
      alert("There is no conversation to save.");
      return;
    }

    if (hasSavedCurrentConversation) {
      alert("This conversation has already been saved.");
      return;
    }

    // COLLECT FEEDBACK FOR CURRENT MESSAGES
    const conversationFeedback = {};

    messages.forEach(message => {

      if (
        message.sender === "bot" &&
        responseFeedback[message.id]
      ) {
        conversationFeedback[message.id] =
          responseFeedback[message.id];
      }

    });

    const conversation = {
      id: Date.now(),
      date: new Date().toISOString(),
      messages: messages,
      rating: overallRating,
      comment: overallComment,
      responseFeedback: conversationFeedback
    };

    setSavedConversations(previous => [
      ...previous,
      conversation
    ]);

    setHasSavedCurrentConversation(true);

    alert("Conversation saved successfully!");
  }

  // START NEW CHAT
  function handleNewChat() {

    if (messages.length > 0 && !hasSavedCurrentConversation) {
      saveConversationAutomatically();
    }

    setMessages([]);
    setInput("");
    setSelectedProduct("");
    setStage("product");

    setOverallRating(0);
    setOverallComment("");
    setOverallSubmitted(false);

    // DO NOT CLEAR responseFeedback.
    // Previous conversation feedback must remain available.

    setHasSavedCurrentConversation(false);

    setFeedbackTarget(null);
    setFeedbackType("");
    setFeedbackText("");
    setSelectedRating(0);
  }

  // SAVE WITHOUT ALERT WHEN STARTING NEW CHAT
  function saveConversationAutomatically() {

    const conversationFeedback = {};

    messages.forEach(message => {

      if (
        message.sender === "bot" &&
        responseFeedback[message.id]
      ) {
        conversationFeedback[message.id] =
          responseFeedback[message.id];
      }

    });

    const conversation = {
      id: Date.now(),
      date: new Date().toISOString(),
      messages: messages,
      rating: overallRating,
      comment: overallComment,
      responseFeedback: conversationFeedback
    };

    setSavedConversations(previous => [
      ...previous,
      conversation
    ]);
  }

  // OPEN INDIVIDUAL FEEDBACK
  function openFeedback(messageId, type) {

    setFeedbackTarget(messageId);
    setFeedbackType(type);
    setSelectedRating(0);
    setFeedbackText("");
  }

  // SUBMIT INDIVIDUAL FEEDBACK
  function submitFeedback() {

    if (feedbackType === "up" && selectedRating === 0) {
      alert("Please select a rating.");
      return;
    }

    if (feedbackType === "down" && !feedbackText.trim()) {
      alert("Please provide feedback.");
      return;
    }

    setResponseFeedback(previous => ({
      ...previous,
      [feedbackTarget]: {
        type: feedbackType,
        rating: selectedRating,
        comment: feedbackText
      }
    }));

    // Allow saving the updated feedback
    setHasSavedCurrentConversation(false);

    setFeedbackTarget(null);
    setFeedbackType("");
    setFeedbackText("");
    setSelectedRating(0);
  }

  // SUBMIT OVERALL FEEDBACK
  function submitOverallFeedback() {

    if (overallRating === 0) {
      alert("Please select an overall rating.");
      return;
    }

    const feedback = {
      rating: overallRating,
      comment: overallComment,
      submittedAt: new Date().toISOString()
    };

    localStorage.setItem(
      "overallFeedback",
      JSON.stringify(feedback)
    );

    setOverallSubmitted(true);
    setHasSavedCurrentConversation(false);
  }

  return (
    <div className={`app ${theme}`}>

      <Sidebar
        onNewChat={handleNewChat}
        onHistory={() => navigate("/history")}
      />

      <main className="main-content">

        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <ChatWindow
          messages={messages}
          products={products}
          onSelectProduct={handleProductClick}
          responseFeedback={responseFeedback}
          onOpenFeedback={openFeedback}
          stage={stage}
          overallRating={overallRating}
          setOverallRating={setOverallRating}
          overallComment={overallComment}
          setOverallComment={setOverallComment}
          overallSubmitted={overallSubmitted}
          onSubmitOverallFeedback={submitOverallFeedback}
        />

        <ChatInput
          input={input}
          setInput={setInput}
          onSubmit={handleSubmit}
          onSave={saveConversation}
        />

        {feedbackTarget !== null && (
          <FeedbackModal
            feedbackType={feedbackType}
            selectedRating={selectedRating}
            setSelectedRating={setSelectedRating}
            feedbackText={feedbackText}
            setFeedbackText={setFeedbackText}
            onSubmit={submitFeedback}
            onClose={() => setFeedbackTarget(null)}
          />
        )}

      </main>
    </div>
  );
}

// MAIN APPLICATION
function App() {

  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme(previous =>
      previous === "light" ? "dark" : "light"
    );
  }

  return (
    <Routes>

      <Route
        path="/"
        element={
          <ChatPage
            theme={theme}
            toggleTheme={toggleTheme}
          />
        }
      />

      <Route
        path="/history"
        element={<History theme={theme} />}
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default App;
