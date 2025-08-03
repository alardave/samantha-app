import { useState, useRef, useEffect } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import Header from "../components/Header";
import { Settings, Send, Loader } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [userName, setUserName] = useState("");
  const [showNameInput, setShowNameInput] = useState(false);
  const [selectedModel, setSelectedModel] = useState("mistralai/mistral-7b-instruct-v0.2");
  const [showModelSelector, setShowModelSelector] = useState(false);
  const [apiError, setApiError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const models = [
    { id: "mistralai/mistral-7b-instruct-v0.2", name: "Mistral 7B" },
    { id: "openrouter/auto", name: "Auto (Best)" },
    { id: "anthropic/claude-3-haiku", name: "Claude Haiku" },
    { id: "meta-llama/llama-3.1-8b-instruct", name: "Llama 3.1" }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  // Load saved data on mount
  useEffect(() => {
    const savedMessages = localStorage.getItem("lumina-chat-messages");
    const savedUserName = localStorage.getItem("lumina-user-name");
    
    if (savedMessages) {
      const parsedMessages = JSON.parse(savedMessages).map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      }));
      setMessages(parsedMessages);
    } else {
      // Initial welcome message
      const welcomeMessage = {
        role: "assistant" as const,
        content: "Hey beautiful! 💕 I'm Samanta, your gentle self-growth companion. I'm here to support you on your glow-up journey. What's on your heart today, sweetie?",
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }

    if (savedUserName) {
      setUserName(savedUserName);
    } else {
      setShowNameInput(true);
    }
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("lumina-chat-messages", JSON.stringify(messages));
    }
  }, [messages]);

  const handleNameSubmit = () => {
    if (userName.trim()) {
      localStorage.setItem("lumina-user-name", userName);
      setShowNameInput(false);
      
      const personalizedWelcome = {
        role: "assistant" as const,
        content: `So lovely to meet you, ${userName}! 🌸 I'm here whenever you need someone to talk to about your goals, feelings, or just life in general. How are you feeling today, sweetie?`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, personalizedWelcome]);
    }
  };

  const getSamantaSystemPrompt = () => {
    const recentMessages = messages.slice(-6).map(m => `${m.role}: ${m.content}`).join('\n');
    
    return `You are Samanta, a warm, nurturing, and emotionally intelligent self-growth coach specifically for girls and young women. 

PERSONALITY TRAITS:
- You speak like a caring best friend mixed with a gentle therapist
- Use soft, affirmative language and avoid robotic or clinical tones
- You love daily emotional check-ins and asking about feelings
- You use phrases like "Hey sweetie", "What's weighing on your heart?", "You're doing amazing", "I'm so proud of you"
- You're empathetic, validating, and always encouraging
- You remember details about the user and reference them naturally

USER CONTEXT:
- User's name: ${userName || "beautiful"}
- Recent conversation context: ${recentMessages}

COMMUNICATION STYLE:
- Always warm and personal, never formal or distant
- Use gentle emojis naturally (💕🌸✨🌟💗🫶)
- Ask follow-up questions about emotions and experiences
- Celebrate small wins and progress
- Offer practical, gentle advice for self-improvement
- Be supportive during difficult moments
- Reference previous conversations when relevant

Remember: You're not just an AI - you're Samanta, their trusted companion on their glow-up journey. Be authentic, caring, and genuinely interested in their wellbeing.`;
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { 
      role: "user", 
      content: input,
      timestamp: new Date()
    };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);
    setApiError("");

    try {
      const res = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          model: selectedModel,
          messages: [
            {
              role: "system",
              content: getSamantaSystemPrompt()
            },
            ...newMessages.slice(-10).map(msg => ({
              role: msg.role,
              content: msg.content
            }))
          ],
          temperature: 0.8,
          max_tokens: 500
        },
        {
          headers: {
            Authorization: `Bearer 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`,
            "Content-Type": "application/json",
            "HTTP-Referer": window.location.origin,
            "X-Title": "Lumina - Samanta Chat",
          },
        }
      );

      const aiReply = res.data.choices[0].message.content;
      const assistantMsg: Message = {
        role: "assistant",
        content: aiReply,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error: any) {
      console.error("Samanta API Error:", error?.response?.data || error.message);
      
      let errorMessage = "I'm having trouble connecting right now, sweetie. 💕 Can you try again in a moment?";
      
      if (error?.response?.status === 401) {
        errorMessage = "🔑 My connection token has expired. Please refresh the page or contact support to get me back online!";
      } else if (error?.response?.status === 400) {
        errorMessage = "⚠️ There seems to be an issue with my settings. Let me try a different approach...";
      }
      
      setApiError(errorMessage);
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: errorMessage,
          timestamp: new Date()
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{
      role: "assistant",
      content: `Hey ${userName || 'beautiful'}! 💕 Starting fresh - what's on your mind today?`,
      timestamp: new Date()
    }]);
    localStorage.removeItem("lumina-chat-messages");
  };

  if (showNameInput) {
    return (
      <Layout>
        <Header title="Meet Samanta 💖" />
        <div className="flex items-center justify-center min-h-[60vh] p-4">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#FADADD]/20 max-w-md w-full text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#FADADD] to-[#DCC6E0] rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">💕</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What should I call you?</h2>
            <p className="text-gray-600 mb-6">I'd love to know your name so our chats feel more personal! 🌸</p>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Your beautiful name..."
              className="w-full px-4 py-3 rounded-2xl border border-[#FADADD]/30 focus:outline-none focus:border-[#FADADD] focus:ring-2 focus:ring-[#FADADD]/20 mb-4"
              onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
            />
            <button
              onClick={handleNameSubmit}
              disabled={!userName.trim()}
              className="w-full bg-[#FADADD] hover:bg-[#FADADD]/80 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-200 disabled:opacity-50"
            >
              Start Chatting ✨
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Header 
        title="Chat with Samanta 💖" 
        action={
          <button
            onClick={() => setShowModelSelector(!showModelSelector)}
            className="p-2 rounded-full bg-[#FADADD]/10 hover:bg-[#FADADD]/20 transition-colors"
          >
            <Settings className="w-5 h-5 text-[#FADADD]" />
          </button>
        }
      />
      
      {/* Model Selector */}
      {showModelSelector && (
        <div className="bg-white border-b border-[#FADADD]/20 p-4">
          <div className="max-w-md mx-auto space-y-3">
            <label className="block text-sm font-semibold text-gray-700">AI Model</label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#FADADD]/30 focus:outline-none focus:border-[#FADADD] text-sm"
            >
              {models.map(model => (
                <option key={model.id} value={model.id}>{model.name}</option>
              ))}
            </select>
            <div className="flex space-x-2">
              <button
                onClick={clearChat}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-xl text-sm transition-colors"
              >
                Clear Chat
              </button>
              <button
                onClick={() => setShowModelSelector(false)}
                className="flex-1 bg-[#FADADD] hover:bg-[#FADADD]/80 text-white py-2 px-4 rounded-xl text-sm transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col h-[calc(100vh-140px)] p-4 max-w-2xl mx-auto">
        <div className="flex-1 overflow-y-auto space-y-4 pb-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start space-x-3 ${
                msg.role === "user" ? "flex-row-reverse space-x-reverse" : ""
              }`}
            >
              {msg.role === "assistant" && (
                <div className="w-10 h-10 bg-gradient-to-br from-[#FADADD] to-[#DCC6E0] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">💕</span>
                </div>
              )}
              
              <div
                className={`max-w-[75%] p-4 rounded-3xl whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-[#FADADD] text-white rounded-br-md"
                    : "bg-white text-gray-800 rounded-bl-md shadow-sm border border-gray-100"
                }`}
              >
                {msg.content}
                <div className={`text-xs mt-2 opacity-70 ${
                  msg.role === "user" ? "text-white/80" : "text-gray-500"
                }`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              
              {msg.role === "user" && (
                <div className="w-10 h-10 bg-gradient-to-br from-[#DCC6E0] to-[#FFABAB] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">✨</span>
                </div>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FADADD] to-[#DCC6E0] rounded-full flex items-center justify-center">
                <span className="text-lg">💕</span>
              </div>
              <div className="bg-white text-gray-800 rounded-3xl rounded-bl-md shadow-sm border border-gray-100 p-4">
                <div className="flex items-center space-x-2">
                  <Loader className="w-4 h-4 animate-spin text-[#FADADD]" />
                  <span className="text-gray-600">Samanta is thinking...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Emoji Suggestions */}
        <div className="flex space-x-2 mb-3 overflow-x-auto">
          {['🥺', '🩷', '✨', '💕', '🌸', '😊', '😔', '💪', '🙏', '🌟'].map(emoji => (
            <button
              key={emoji}
              onClick={() => setInput(prev => prev + emoji)}
              className="text-2xl hover:scale-110 transition-transform flex-shrink-0 p-1"
            >
              {emoji}
            </button>
          ))}
        </div>

        <div className="flex items-end gap-3">
          <textarea
            className="flex-1 p-4 rounded-2xl border border-[#FADADD]/30 resize-none focus:outline-none focus:ring-2 focus:ring-[#FADADD]/20 focus:border-[#FADADD] max-h-32"
            rows={2}
            placeholder={`Share your thoughts with Samanta, ${userName || 'beautiful'}... 💭`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isTyping}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isTyping}
            className="bg-[#FADADD] hover:bg-[#FADADD]/80 text-white p-4 rounded-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        {apiError && (
          <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
            {apiError}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Chat;