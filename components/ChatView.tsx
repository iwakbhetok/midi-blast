
import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import MessageBubble from './MessageBubble';
import LoadingSpinner from './LoadingSpinner';
import { getRecipeFromImage } from '../services/geminiService';
import { createFeedbackMessage } from '../constants';
import type { Message, Recipe } from '../types';

interface ChatViewProps {
  messages: Message[];
  addMessage: (message: Omit<Message, 'id'>) => void;
  setRecipe: (recipe: Recipe | null) => void;
}

const ChatView: React.FC<ChatViewProps> = ({ messages, addMessage, setRecipe }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  useEffect(() => {
    if (location.state?.fromCheckout && location.state?.recipeName) {
      addMessage(createFeedbackMessage(location.state.recipeName));
      navigate('.', { replace: true, state: {} });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);



  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64 = reader.result as string;
      addMessage({ sender: 'user', type: 'image', content: base64 });

      try {
        const base64Data = base64.split(',')[1];
        const recipeResult = await getRecipeFromImage(base64Data);
        setRecipe(recipeResult);
        addMessage({
          sender: 'ai',
          type: 'recipe',
          content: `Berikut resep yang cocok untukmu: ${recipeResult.recipeName}`,
          recipe: recipeResult,
        });
      } catch (error: any) {
        addMessage({
          sender: 'ai',
          type: 'text',
          content: error.message || 'Gagal memproses gambar.',
        });
      } finally {
        setIsProcessing(false);
      }
    };
    reader.onerror = () => {
        setIsProcessing(false);
        addMessage({ sender: 'ai', type: 'text', content: 'Gagal membaca file gambar.'});
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <Header title="Alfamidi" />
      <main className="flex-1 overflow-y-auto p-4 space-y-4 bg-repeat" style={{backgroundImage: `url('/assets/images/wa-bg.jpg')`}}>
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isProcessing && (
            <div className="flex justify-start">
                 <div className="max-w-sm rounded-lg px-4 py-2 shadow-md bg-white text-gray-800 rounded-bl-none flex items-center space-x-2">
                    <LoadingSpinner />
                    <span>Mencari Inspirasi Resep Special untukmu...</span>
                 </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </main>
      <footer className="bg-gray-200 p-2 flex items-center">
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileUpload}
          className="hidden"
          disabled={isProcessing}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="p-2 text-gray-600 hover:text-gray-900 rounded-full hover:bg-gray-300 transition-colors"
          disabled={isProcessing}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </button>
        <div className="flex-1 mx-2">
            <p className="text-sm text-gray-500">
                {isProcessing ? 'Sedang memproses...' : 'Upload gambar bahan masakanmu'}
            </p>
        </div>
      </footer>
    </div>
  );
};

export default ChatView;
