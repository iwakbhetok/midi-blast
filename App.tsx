
import React, { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import ChatView from './components/ChatView';
import CheckoutView from './components/CheckoutView';
import { INITIAL_MESSAGE } from './constants';
import type { Message, Recipe } from './types';

function App() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  const addMessage = (newMessage: Omit<Message, 'id'>) => {
    setMessages(prev => [...prev, { ...newMessage, id: prev.length + 1 }]);
  };

  return (
    <div className="w-full h-screen flex justify-center items-center">
        <div className="w-full max-w-md h-full sm:h-[90vh] sm:max-h-[800px] bg-white shadow-2xl rounded-lg overflow-hidden flex flex-col">
            <HashRouter>
                <Routes>
                    <Route 
                        path="/" 
                        element={
                            <ChatView 
                                messages={messages}
                                addMessage={addMessage}
                                setRecipe={setRecipe}
                            />
                        } 
                    />
                    <Route 
                        path="/checkout" 
                        element={<CheckoutView recipe={recipe} />} 
                    />
                </Routes>
            </HashRouter>
        </div>
    </div>
  );
}

export default App;
