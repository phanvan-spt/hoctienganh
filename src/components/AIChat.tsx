import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Volume2, Languages, X, Sparkles, Mic2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { getAITeacherResponse } from '../services/geminiService';
import { useSpeech } from '../hooks/useSpeech';
import { ChatMessage } from '../types';
import { TeacherSunny } from './TeacherSunny';
import { playSound } from '../lib/sounds';

export const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Hello! I'm Teacher Sunny! 🎉 I'm so happy to see you! Let's learn English together! 😊☀️" }
  ]);
  const [input, setInput] = useState('');
  const [isBilingual, setIsBilingual] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { speak, startListening, isListening, isSpeaking, transcript } = useSpeech();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-send transcript when listening ends
  useEffect(() => {
    if (!isListening && transcript && transcript !== messages[messages.length - 1]?.content) {
      handleSend(transcript);
    }
  }, [isListening, transcript]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (textOverride?: string) => {
    const messageToSend = textOverride || input;
    if (!messageToSend.trim()) return;

    playSound('click');
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: messageToSend }]);
    setIsLoading(true);

    const history = messages.map(m => ({
      role: (m.role === 'assistant' ? 'model' : 'user') as 'user' | 'model',
      parts: [{ text: m.content }]
    }));

    const response = await getAITeacherResponse(messageToSend, history, isBilingual);
    
    setMessages(prev => [...prev, { role: 'assistant', content: response || '' }]);
    setIsLoading(false);
    
    if (response) {
      speak(response);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 w-80 sm:w-96"
          >
            <Card className="glass-card overflow-hidden rounded-2xl border-none shadow-2xl">
              <CardHeader className="bg-primary flex flex-row items-center justify-between p-4 text-slate-900">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border-2 border-white">
                    <AvatarImage src="https://api.dicebear.com/7.x/bottts/svg?seed=Sunny&backgroundColor=ffd700" />
                    <AvatarFallback>TS</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">Teacher Sunny</CardTitle>
                    <p className="text-xs opacity-80">Online & Ready to Help!</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsBilingual(!isBilingual)}
                    className={isBilingual ? "text-secondary" : "text-slate-600"}
                    title="Switch Bilingual Mode"
                  >
                    <Languages className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-80 p-4" ref={scrollRef}>
                  <div className="space-y-4">
                    {messages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl p-3 text-sm shadow-sm ${
                            msg.role === 'user'
                              ? 'bg-sky text-white rounded-tr-none'
                              : 'bg-yellow-100 text-slate-800 rounded-tl-none border border-yellow-200'
                          }`}
                        >
                          {msg.role === 'assistant' && <span className="mr-1">🤖</span>}
                          {msg.content}
                          {msg.role === 'assistant' && (
                            <button
                              onClick={() => speak(msg.content)}
                              className="ml-2 inline-block align-middle opacity-50 hover:opacity-100"
                            >
                              <Volume2 className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </motion.div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-yellow-100 text-slate-800 rounded-2xl rounded-tl-none px-4 py-2 text-sm shadow-sm border border-yellow-200">
                          <motion.span
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                          >
                            Teacher Sunny is thinking... 🤖
                          </motion.span>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
                <div className="absolute top-16 right-4 pointer-events-none opacity-20">
                  <TeacherSunny className="w-32" mood={isLoading ? "thinking" : "happy"} isSpeaking={isSpeaking} />
                </div>
                <div className="border-t p-4 flex gap-2">
                  <Button
                    onClick={startListening}
                    variant="outline"
                    size="icon"
                    className={`rounded-full ${isListening ? 'bg-red-100 text-red-500 animate-pulse' : ''}`}
                  >
                    <Mic2 className="h-5 w-5" />
                  </Button>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message..."
                    className="flex-1 rounded-full border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <Button onClick={() => handleSend()} size="icon" className="rounded-full bg-primary hover:bg-primary/90 text-slate-900">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="icon"
        className="h-16 w-16 rounded-full bg-primary shadow-xl hover:bg-primary/90 bouncy-button text-slate-900"
      >
        <Avatar className="h-12 w-12">
          <AvatarImage src="https://api.dicebear.com/7.x/bottts/svg?seed=Sunny&backgroundColor=ffd700" />
          <AvatarFallback>TS</AvatarFallback>
        </Avatar>
      </Button>
    </div>
  );
};
