import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Bot,
  Send,
  User,
  X,
  RefreshCw,
  MessageSquare,
  HelpCircle,
  Lightbulb,
  BookOpen
} from 'lucide-react';

interface CallMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

interface AICallAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  isMutedApp?: boolean;
}

export const AICallAssistantModal: React.FC<AICallAssistantModalProps> = ({
  isOpen,
  onClose,
  isMutedApp = false,
}) => {
  const [callState, setCallState] = useState<'idle' | 'calling' | 'connected' | 'ended'>('idle');
  const [messages, setMessages] = useState<CallMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState(isMutedApp);
  const [isSpeakingAI, setIsSpeakingAI] = useState(false);
  const [isThinkingAI, setIsThinkingAI] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState<string>('pronunciation');

  const recognitionRef = useRef<any>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<any>(null);
  const ringAudioContextRef = useRef<AudioContext | null>(null);

  // Auto scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinkingAI]);

  // Call timer counter
  useEffect(() => {
    if (callState === 'connected') {
      timerRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (callState === 'idle') setCallDuration(0);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [callState]);

  // Initialize Web Speech Recognition if available
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'es-CO'; // Accepts Spanish/English mix

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript && transcript.trim()) {
            handleSendMessage(transcript);
          }
          setIsListening(false);
        };

        recognition.onerror = (err: any) => {
          console.warn('Speech recognition error:', err);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  // Play synthesized phone ring tone during 'calling' phase
  const playRingingSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      ringAudioContextRef.current = ctx;

      const playBeep = () => {
        if (ctx.state === 'closed') return;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.frequency.value = 440; // Ring tone frequencies
        osc2.frequency.value = 480;

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

        osc1.start(ctx.currentTime);
        osc2.start(ctx.currentTime);
        osc1.stop(ctx.currentTime + 1.2);
        osc2.stop(ctx.currentTime + 1.2);
      };

      playBeep();
      const interval = setInterval(() => {
        if (ringAudioContextRef.current) {
          playBeep();
        } else {
          clearInterval(interval);
        }
      }, 2500);

      return () => clearInterval(interval);
    } catch (e) {
      console.warn('Could not play ring sound', e);
    }
  };

  const stopRingingSound = () => {
    if (ringAudioContextRef.current) {
      ringAudioContextRef.current.close().catch(() => {});
      ringAudioContextRef.current = null;
    }
  };

  // Start Call Handler
  const handleStartCall = () => {
    setCallState('calling');
    playRingingSound();

    // Simulate connecting after 2.5s ring
    setTimeout(() => {
      stopRingingSound();
      setCallState('connected');

      // Initial greeting message from Teacher Bee
      const greetingText =
        "¡Hello! 🐝 I'm Teacher Bee, your English AI Assistant for 6th Grade! ¿En qué te puedo ayudar hoy con el Spelling Bee?";

      const initialMessage: CallMessage = {
        id: 'msg-0',
        sender: 'assistant',
        text: greetingText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages([initialMessage]);
      speakResponse(greetingText);
    }, 2200);
  };

  // End Call Handler
  const handleEndCall = () => {
    stopRingingSound();
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingAI(false);
    setIsListening(false);
    setCallState('ended');
  };

  // Restart/Re-call
  const handleResetCall = () => {
    setMessages([]);
    setCallState('idle');
    setCallDuration(0);
  };

  // Speech playback logic (Gemini Audio or Browser Fallback)
  const speakResponse = (text: string, base64Audio?: string | null) => {
    if (isSpeakerMuted) return;

    if (base64Audio) {
      try {
        const audioUrl = `data:audio/mp3;base64,${base64Audio}`;
        const audio = new Audio(audioUrl);
        audioPlayerRef.current = audio;

        setIsSpeakingAI(true);
        audio.play().catch(() => {
          fallbackSpeechSynthesis(text);
        });

        audio.onended = () => {
          setIsSpeakingAI(false);
        };
        return;
      } catch (e) {
        console.warn('Audio play error, falling back:', e);
      }
    }

    fallbackSpeechSynthesis(text);
  };

  const fallbackSpeechSynthesis = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.95;

      // Select an English voice if available
      const voices = window.speechSynthesis.getVoices();
      const enVoice = voices.find((v) => v.lang.startsWith('en'));
      if (enVoice) utterance.voice = enVoice;

      setIsSpeakingAI(true);
      utterance.onend = () => setIsSpeakingAI(false);
      utterance.onerror = () => setIsSpeakingAI(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  // Send Message / Student Prompt to Gemini API
  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isThinkingAI) return;

    const userMsg: CallMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsThinkingAI(true);

    try {
      // Call server backend endpoint /api/ai/call-assistant
      const response = await fetch('/api/ai/call-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text.trim(),
          history: messages.map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      const data = await response.json();
      setIsThinkingAI(false);

      if (data.error) {
        throw new Error(data.error);
      }

      const replyText = data.text || 'Sorry, could you repeat that?';

      const aiMsg: CallMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      speakResponse(replyText, data.audio);
    } catch (error) {
      console.error('AI call error:', error);
      setIsThinkingAI(false);

      const errorMsg: CallMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: '¡Ups! Tuve un inconveniente de conexión. Pero sigo aquí para ayudarte a practicar.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  // Toggle Microphone recognition
  const toggleListening = () => {
    if (isMicMuted) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      if (recognitionRef.current) {
        try {
          setIsListening(true);
          recognitionRef.current.start();
        } catch (e) {
          console.warn('Recognition start issue:', e);
          setIsListening(false);
        }
      } else {
        alert('El reconocimiento de voz no está disponible en este navegador. Puedes escribir tu consulta por texto.');
      }
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border-2 border-slate-700/80 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] text-slate-100">
        
        {/* Modal Header Bar */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 bg-yellow-400 text-slate-950 font-black rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-yellow-500/20">
                🐝
              </div>
              <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-900 rounded-full animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black font-fredoka text-lg text-white">
                  Teacher Bee AI Call
                </h3>
                <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Gemini 3.1 Live
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Asistente Virtual de Voz • I.E. Bello Horizonte 6º
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              if (callState === 'calling' || callState === 'connected') {
                handleEndCall();
              }
              onClose();
            }}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Body Content based on Call State */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {/* STATE 1: IDLE / PRE-CALL SCREEN */}
          {callState === 'idle' && (
            <div className="py-6 text-center space-y-6 max-w-lg mx-auto">
              <div className="relative inline-block">
                <div className="w-24 h-24 bg-gradient-to-tr from-yellow-400 to-amber-500 rounded-full flex items-center justify-center text-5xl shadow-2xl border-4 border-slate-800 mx-auto transform hover:scale-105 transition">
                  🐝
                </div>
                <div className="absolute -top-2 -right-2 bg-indigo-600 text-white p-2 rounded-full shadow-lg border-2 border-slate-900">
                  <Bot className="w-5 h-5" />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-black font-fredoka text-white">
                  Llamada con Teacher Bee IA
                </h2>
                <p className="text-slate-300 text-sm mt-1 max-w-md mx-auto">
                  Practica tu pronunciación, resuelve dudas de vocabulario o haz dictados en tiempo real con nuestra inteligencia artificial.
                </p>
              </div>

              {/* Topic selection chips */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                  Elige el tema de conversación:
                </label>
                <div className="grid grid-cols-2 gap-2 text-left">
                  <button
                    onClick={() => setSelectedTopic('pronunciation')}
                    className={`p-3 rounded-2xl border text-xs sm:text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                      selectedTopic === 'pronunciation'
                        ? 'bg-yellow-400/20 border-yellow-400 text-yellow-300 shadow-md'
                        : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <BookOpen className="w-4 h-4 text-yellow-400 shrink-0" />
                    <span>🗣️ Pronunciación</span>
                  </button>

                  <button
                    onClick={() => setSelectedTopic('spelling')}
                    className={`p-3 rounded-2xl border text-xs sm:text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                      selectedTopic === 'spelling'
                        ? 'bg-yellow-400/20 border-yellow-400 text-yellow-300 shadow-md'
                        : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <Lightbulb className="w-4 h-4 text-yellow-400 shrink-0" />
                    <span>🔤 Tips de Deletreo</span>
                  </button>

                  <button
                    onClick={() => setSelectedTopic('grammar')}
                    className={`p-3 rounded-2xl border text-xs sm:text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                      selectedTopic === 'grammar'
                        ? 'bg-yellow-400/20 border-yellow-400 text-yellow-300 shadow-md'
                        : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <HelpCircle className="w-4 h-4 text-yellow-400 shrink-0" />
                    <span>❓ Preguntas de 6º</span>
                  </button>

                  <button
                    onClick={() => setSelectedTopic('free')}
                    className={`p-3 rounded-2xl border text-xs sm:text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                      selectedTopic === 'free'
                        ? 'bg-yellow-400/20 border-yellow-400 text-yellow-300 shadow-md'
                        : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4 text-yellow-400 shrink-0" />
                    <span>💬 Charla Libre</span>
                  </button>
                </div>
              </div>

              {/* Big Call Action Button */}
              <button
                onClick={handleStartCall}
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black font-fredoka text-lg sm:text-xl rounded-2xl shadow-xl shadow-emerald-500/25 border-b-4 border-emerald-700 active:translate-y-0.5 active:border-b-0 flex items-center justify-center gap-3 transition-all cursor-pointer"
              >
                <Phone className="w-6 h-6 animate-bounce" />
                <span>INICIAR LLAMADA DE VOZ</span>
              </button>
            </div>
          )}

          {/* STATE 2: CALLING / RINGING */}
          {callState === 'calling' && (
            <div className="py-12 text-center space-y-6">
              <div className="relative inline-block">
                <div className="w-28 h-28 bg-yellow-400 rounded-full flex items-center justify-center text-6xl shadow-2xl border-4 border-yellow-300 animate-pulse mx-auto">
                  🐝
                </div>
                <div className="absolute inset-0 rounded-full border-4 border-emerald-400 animate-ping opacity-75" />
              </div>

              <div>
                <h3 className="text-xl font-black font-fredoka text-white">
                  Llamando a Teacher Bee...
                </h3>
                <p className="text-sm text-yellow-300 font-semibold animate-pulse mt-1">
                  Estableciendo llamada con el servidor de voz Gemini AI ⚡
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleEndCall}
                  className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-2xl shadow-lg border-b-4 border-rose-800 flex items-center gap-2 mx-auto cursor-pointer"
                >
                  <PhoneOff className="w-5 h-5" />
                  <span>Cancelar</span>
                </button>
              </div>
            </div>
          )}

          {/* STATE 3: CONNECTED / ACTIVE CALL LOG */}
          {callState === 'connected' && (
            <div className="space-y-4">
              {/* Call Top Banner & Visualizer */}
              <div className="bg-slate-800/90 rounded-2xl p-4 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-2xl shadow">
                      🐝
                    </div>
                    {isSpeakingAI && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full animate-ping" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold font-fredoka text-base text-white flex items-center gap-2">
                      Teacher Bee <span className="text-xs text-emerald-400 font-mono">En Línea</span>
                    </h4>
                    <p className="text-xs text-slate-400 font-mono">
                      Duración: <span className="text-yellow-300 font-bold">{formatDuration(callDuration)}</span>
                    </p>
                  </div>
                </div>

                {/* Audio Wave Visualizer representation */}
                <div className="flex items-center gap-1.5 h-8 bg-slate-900 px-4 py-1.5 rounded-xl border border-slate-700">
                  {[40, 75, 50, 90, 60, 80, 45, 100, 65, 30].map((h, i) => (
                    <div
                      key={i}
                      className={`w-1 rounded-full transition-all duration-300 ${
                        isSpeakingAI
                          ? 'bg-yellow-400 animate-pulse'
                          : isListening
                          ? 'bg-emerald-400 animate-pulse'
                          : 'bg-slate-600'
                      }`}
                      style={{
                        height: isSpeakingAI || isListening ? `${(h * (i % 2 === 0 ? 0.9 : 0.6))}%` : '20%',
                      }}
                    />
                  ))}
                  <span className="text-[11px] text-slate-400 font-bold ml-2">
                    {isSpeakingAI ? 'Hablando...' : isListening ? 'Escuchando...' : 'En vivo'}
                  </span>
                </div>
              </div>

              {/* Live Chat Messages Feed */}
              <div className="space-y-3 min-h-[220px] max-h-[320px] overflow-y-auto pr-1">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2 sm:gap-3 ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.sender === 'assistant' && (
                      <div className="w-8 h-8 rounded-full bg-yellow-400 text-slate-950 font-black flex items-center justify-center text-sm shrink-0 shadow">
                        🐝
                      </div>
                    )}
                    <div
                      className={`max-w-[82%] p-3.5 rounded-2xl text-xs sm:text-sm space-y-1 ${
                        msg.sender === 'user'
                          ? 'bg-indigo-600 text-white rounded-br-none shadow-md'
                          : 'bg-slate-800 text-slate-100 border border-slate-700 rounded-bl-none shadow'
                      }`}
                    >
                      <p className="leading-relaxed font-medium">{msg.text}</p>
                      <span className="text-[10px] opacity-60 block text-right font-mono">
                        {msg.timestamp}
                      </span>
                    </div>
                    {msg.sender === 'user' && (
                      <div className="w-8 h-8 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-xs shrink-0 shadow">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}

                {isThinkingAI && (
                  <div className="flex gap-2 justify-start items-center text-xs text-yellow-300 font-bold animate-pulse">
                    <div className="w-8 h-8 rounded-full bg-yellow-400 text-slate-950 font-black flex items-center justify-center text-sm">
                      🐝
                    </div>
                    <span>Teacher Bee está pensando la respuesta...</span>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Quick Prompt Chips during Call */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                <span className="text-[11px] font-bold text-slate-400 shrink-0">Atajos:</span>
                <button
                  onClick={() => handleSendMessage('¿Cómo se pronuncia correctamente "Elephant"?')}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold whitespace-nowrap border border-slate-700 transition cursor-pointer"
                >
                  🐘 Pronunciar "Elephant"
                </button>
                <button
                  onClick={() => handleSendMessage('¿Me puedes dictar una palabra fácil en inglés?')}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold whitespace-nowrap border border-slate-700 transition cursor-pointer"
                >
                  📝 Dame un dictado
                </button>
                <button
                  onClick={() => handleSendMessage('¿Cuál es un consejo para ganar el Spelling Bee?')}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold whitespace-nowrap border border-slate-700 transition cursor-pointer"
                >
                  🏆 Consejos para ganar
                </button>
              </div>

              {/* Call Control Toolbar & Input Bar */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                {/* Voice / Text Input Box */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2"
                >
                  {/* Mic Toggle Button for Speech Recognition */}
                  <button
                    type="button"
                    onClick={toggleListening}
                    disabled={isMicMuted}
                    title={isListening ? 'Detener micrófono' : 'Hablar con micrófono'}
                    className={`p-3 rounded-xl transition cursor-pointer border ${
                      isListening
                        ? 'bg-rose-500 text-white animate-bounce border-rose-400 shadow-lg shadow-rose-500/30'
                        : isMicMuted
                        ? 'bg-slate-800 text-slate-500 border-slate-700'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500 shadow-md'
                    }`}
                  >
                    {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>

                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={
                      isListening
                        ? '🎤 Escuchando tu voz en vivo...'
                        : 'Escribe tu mensaje para Teacher Bee...'
                    }
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400 transition"
                  />

                  <button
                    type="submit"
                    disabled={!inputText.trim() || isThinkingAI}
                    className="p-3 bg-yellow-400 hover:bg-yellow-300 disabled:opacity-40 text-slate-950 font-bold rounded-xl shadow transition cursor-pointer"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </form>

                {/* Call Control Action Buttons */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    {/* Mute Mic button */}
                    <button
                      onClick={() => setIsMicMuted(!isMicMuted)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
                        isMicMuted
                          ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                          : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {isMicMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                      <span>{isMicMuted ? 'Mic Mutado' : 'Mic ON'}</span>
                    </button>

                    {/* Mute Speaker button */}
                    <button
                      onClick={() => {
                        const next = !isSpeakerMuted;
                        setIsSpeakerMuted(next);
                        if (next && window.speechSynthesis) {
                          window.speechSynthesis.cancel();
                        }
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
                        isSpeakerMuted
                          ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                          : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {isSpeakerMuted ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                      )}
                      <span>{isSpeakerMuted ? 'Voz Mutada' : 'Voz ON'}</span>
                    </button>
                  </div>

                  {/* Red Hangup Button */}
                  <button
                    onClick={handleEndCall}
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md border-b-2 border-rose-800 active:translate-y-0.5 flex items-center gap-2 cursor-pointer"
                  >
                    <PhoneOff className="w-4 h-4" />
                    <span>Colgar Llamada</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STATE 4: CALL ENDED SUMMARY */}
          {callState === 'ended' && (
            <div className="py-8 text-center space-y-5 max-w-md mx-auto">
              <div className="w-16 h-16 bg-slate-800 text-yellow-400 rounded-full flex items-center justify-center text-3xl mx-auto border-2 border-slate-700 shadow-inner">
                📞
              </div>

              <div>
                <h3 className="text-xl font-black font-fredoka text-white">
                  Llamada Finalizada
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Duración total de la llamada: <span className="font-mono font-bold text-yellow-300">{formatDuration(callDuration)}</span>
                </p>
              </div>

              <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 text-xs space-y-2 text-left">
                <div className="flex justify-between text-slate-300">
                  <span>Mensajes intercambiados:</span>
                  <span className="font-bold text-white">{messages.length}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Asistente de Inteligencia Artificial:</span>
                  <span className="font-bold text-emerald-400">Teacher Bee (Gemini 3.1 Live)</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Estado de aprendizaje:</span>
                  <span className="font-bold text-yellow-300">¡Gran Práctica! 🌟</span>
                </div>
              </div>

              <div className="flex gap-3 justify-center pt-2">
                <button
                  onClick={handleResetCall}
                  className="px-5 py-2.5 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black font-fredoka rounded-xl shadow transition cursor-pointer flex items-center gap-2 text-sm"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Volver a Llamar</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl border border-slate-700 transition cursor-pointer text-sm"
                >
                  Cerrar
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
