
import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const navigate = useNavigate();
  const isAI = message.sender === 'ai';

  const handleCheckout = () => {
    navigate('/checkout');
  };

  // Special case for a text message with an image banner
  if (message.type === 'text' && message.image) {
    return (
        <div className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}>
            <div
                className={`max-w-sm rounded-lg shadow-md overflow-hidden ${
                isAI ? 'bg-white text-gray-800 rounded-bl-none' : 'bg-green-100 text-gray-800 rounded-br-none'
                }`}
            >
                <img src={message.image} alt="Food ingredients banner" className="w-full h-auto" />
                <div className="px-4 py-3">
                    <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
            </div>
        </div>
    );
  }

  const renderContent = () => {
    switch (message.type) {
      case 'image':
        return <img src={message.content} alt="User upload" className="rounded-lg max-w-xs" />;
      case 'recipe':
        return (
          <div className="space-y-3">
            <h3 className="font-bold text-lg">{message.recipe?.recipeName}</h3>
            <p className="text-sm">{message.recipe?.description}</p>
            <div>
              <h4 className="font-semibold">Bahan yang dibutuhkan:</h4>
              <ul className="list-disc list-inside text-sm">
                {message.recipe?.requiredIngredients.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
             {message.recipe?.missingIngredients && message.recipe.missingIngredients.length > 0 && (
                <div>
                    <h4 className="font-semibold text-red-600">Bahan yang kurang:</h4>
                     <ul className="list-disc list-inside text-sm text-red-600">
                        {message.recipe?.missingIngredients.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </div>
             )}
            <button
              onClick={handleCheckout}
              className="mt-4 w-full bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
            >
              Checkout Bahan yang Kurang
            </button>
          </div>
        );
      case 'text':
      default:
        return <p className="whitespace-pre-wrap">{message.content}</p>;
    }
  };

  return (
    <div className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}>
      <div
        className={`max-w-sm rounded-lg px-4 py-2 shadow-md ${
          isAI ? 'bg-white text-gray-800 rounded-bl-none' : 'bg-green-100 text-gray-800 rounded-br-none'
        }`}
      >
        {renderContent()}
      </div>
    </div>
  );
};

export default MessageBubble;