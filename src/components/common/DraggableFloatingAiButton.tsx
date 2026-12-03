/**
 * Draggable Floating AI Sensei Mascot & Chat Panel
 * 
 * Features:
 * - Fully draggable floating mascot supporting mouse and touch pointer events.
 * - Pointer capture for reliable, zero-jitter tracking across the viewport.
 * - Boundary constraints ensuring the mascot never disappears off-screen.
 * - Distance threshold (6px) to cleanly separate clicks from drag gestures.
 * - Smart edge-snapping to left or right screen edge on release.
 * - Preserves animated GIF running during drag (never replaced with static image).
 * - Connected to server-side Gemini AI endpoint for fast, accurate Japanese tutoring.
 * - Integrated Text-to-Speech audio button for Japanese pronunciation.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  Send,
  RotateCcw,
  Volume2,
  Square,
  AlertCircle,
} from 'lucide-react';
import { audioService } from '../../services/audioService';
import { generateSenseiResponse } from '../../services/senseiKnowledgeEngine';
import { SkeletonLine } from './MotionPrimitives';
import mascotGif from '../../assets/ai_sensei_mascot.gif';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  isError?: boolean;
  isStreaming?: boolean;
  retryPrompt?: string;
}

const STORAGE_KEY_MASCOT_POS = 'kanjimichi_mascot_position_v1';
const MAX_INPUT_LENGTH = 1500;

function formatFriendlyHttpError(status: number, serverMessage?: unknown): string {
  if (typeof serverMessage === 'string' && serverMessage.trim()) {
    return serverMessage.trim();
  }
  if (status === 429) {
    return 'Permintaanmu terlalu cepat atau kuota AI sedang penuh sementara. Tunggu sebentar lalu coba lagi ya.';
  }
  if (status === 503) {
    return 'Fitur AI Sensei belum aktif saat ini. Silakan coba beberapa saat lagi.';
  }
  if (status === 504) {
    return 'Koneksi ke AI Sensei melewati batas waktu. Silakan coba kirim ulang pertanyaanmu.';
  }
  if (status === 400 || status === 413) {
    return 'Pertanyaan belum dapat diproses. Pastikan tidak kosong dan maksimal 1.500 karakter ya.';
  }
  return 'Layanan AI Sensei sedang sibuk atau mengalami gangguan sementara. Silakan coba lagi ya.';
}

const JAPANESE_SCRIPT_REGEX = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/;

function extractJapaneseForSpeech(text: string): string {
  if (!text) return '';
  // Remove inline kana furigana duplicates like 食べる (たべる) so words aren't spoken twice
  const withoutDuplicateFurigana = text.replace(
    /([\u4e00-\u9faf\u3040-\u309f\u30a0-\u30ff]+)\s*[（(][ぁ-んァ-ヶー]+[）)]/g,
    '$1'
  );
  const segments = withoutDuplicateFurigana.match(
    /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9fafー々〆〇、。！？「」]+/g
  );
  if (!segments || segments.length === 0) return '';
  return segments.join('。 ');
}

function cleanDisplaySymbols(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*_]{3,}\s*$/gm, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/^\s*[-*•]\s+/gm, '')
    .replace(/^\s*\d+[.)]\s+/gm, '')
    .replace(/\*/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const INITIAL_WELCOME_MSG: ChatMessage = {
  id: 'welcome-1',
  role: 'model',
  text: `Hai! Konnichiwa, aku Sensei Kanji Michi. Anggap aja kita lagi ngobrol santai sambil belajar bareng ya!

Kamu bebas tanya apa pun di sini—mau cari arti kata atau kanji, minta dicekin kalimat bahasa Jepangmu, nanya bedanya partikel yang sering bikin ketukar, sampai cerita atau tanya soal budaya dan kehidupan sehari-hari di Jepang. Ada yang lagi pengin kamu tanyain sekarang?`,
  timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
};

const QUICK_TOPICS = [
  'Beda は (wa) dan が (ga)',
  'Bahasa Jepangnya "semangat ya!"',
  'Kenapa orang Jepang sering bilang sumimasen?',
  'Arti kanji 食 dan contohnya',
  'Cek kalimat bahasa Jepangku dong',
];

interface DraggableFloatingAiButtonProps {
  isSidebarOpenMobile?: boolean;
}

export const DraggableFloatingAiButton: React.FC<DraggableFloatingAiButtonProps> = ({
  isSidebarOpenMobile = false,
}) => {
  const hasSavedPosRef = useRef<boolean>(
    typeof window !== 'undefined' && Boolean(localStorage.getItem(STORAGE_KEY_MASCOT_POS))
  );
  const preferredSideRef = useRef<'left' | 'right'>('right');

  // Positioning state: x, y in pixels
  const [position, setPosition] = useState<{ x: number; y: number }>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_MASCOT_POS);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
            if (parsed.side === 'left' || parsed.side === 'right') {
              preferredSideRef.current = parsed.side;
            }
            return { x: parsed.x, y: parsed.y };
          }
        }
      } catch {}
      // Default to bottom-right corner with safe clearance above bottom navigation
      const isMobile = window.innerWidth < 768;
      const marginBottom = isMobile ? 76 : 24;
      const mascotW = isMobile ? 52 : 76;
      const mascotH = isMobile ? 58 : 92;
      const defaultX = Math.max(20, window.innerWidth - mascotW - 14);
      const defaultY = Math.max(100, window.innerHeight - mascotH - marginBottom);
      return { x: defaultX, y: defaultY };
    }
    return { x: 300, y: 500 };
  });

  const [isDragging, setIsDragging] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME_MSG]);
  const [inputText, setInputText] = useState('');
  const [isLoadingReply, setIsLoadingReply] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);

  // Drag tracking refs
  const latestPosRef = useRef<{ x: number; y: number }>(position);
  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    posX: number;
    posY: number;
    hasMoved: boolean;
  }>({ pointerX: 0, pointerY: 0, posX: 0, posY: 0, hasMoved: false });

  const mascotRef = useRef<HTMLDivElement | null>(null);
  const chatPanelRef = useRef<HTMLDivElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const activeRequestAbortRef = useRef<AbortController | null>(null);
  const abortReasonRef = useRef<'timeout' | 'reset' | 'unmount' | null>(null);

  // Dimensions
  const getMascotSize = () =>
    typeof window !== 'undefined' && window.innerWidth < 768
      ? { width: 52, height: 58 }
      : { width: 76, height: 92 };
  const MASCOT_WIDTH = getMascotSize().width;
  const MASCOT_HEIGHT = getMascotSize().height;
  const MARGIN_X = 14;
  const MARGIN_TOP = 72; // Below sticky header
  const getMarginBottom = () =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 76 : 24;

  // Compute safe horizontal bounds so the mascot never overlaps the desktop sidebar
  const getSafeHorizontalBounds = useCallback(() => {
    if (typeof window === 'undefined') {
      return { minX: MARGIN_X, maxX: 300 };
    }
    const winW = window.innerWidth;
    const widthNow = winW < 768 ? 52 : 76;
    let minX = MARGIN_X;

    if (winW >= 768) {
      const desktopSidebar = document.querySelector('[data-kanji-sidebar="desktop"]');
      if (desktopSidebar) {
        const rect = desktopSidebar.getBoundingClientRect();
        if (rect.width > 0) {
          minX = Math.max(MARGIN_X, Math.ceil(rect.right) + 12);
        }
      } else {
        minX = 272;
      }
    }

    const maxX = Math.max(minX, winW - widthNow - MARGIN_X);
    return { minX, maxX };
  }, []);

  // Clamp and optionally snap position to safe viewport edges (outside sidebar & bottom nav)
  const snapToEdge = useCallback(
    (currX: number, currY: number): { x: number; y: number } => {
      if (typeof window === 'undefined') return { x: currX, y: currY };
      const winH = window.innerHeight;
      const { width: wNow, height: hNow } = getMascotSize();
      const { minX, maxX } = getSafeHorizontalBounds();
      const minY = MARGIN_TOP;
      const maxY = Math.max(minY, winH - hNow - getMarginBottom());

      const clampedY = Math.min(Math.max(currY, minY), maxY);
      const midpoint = (minX + maxX) / 2;
      const snapLeft = currX + wNow / 2 < midpoint;
      preferredSideRef.current = snapLeft ? 'left' : 'right';
      const snapX = snapLeft ? minX : maxX;

      return { x: snapX, y: clampedY };
    },
    [getSafeHorizontalBounds]
  );

  // Clamp mascot position on mount & window resize so it stays outside sidebar across desktop/mobile switches
  useEffect(() => {
    const alignForViewport = () => {
      const winH = window.innerHeight;
      const { height: hNow } = getMascotSize();
      const { minX, maxX } = getSafeHorizontalBounds();
      const maxY = Math.max(MARGIN_TOP, winH - hNow - getMarginBottom());

      setPosition((prev) => {
        if (!hasSavedPosRef.current) {
          const defaultAligned = { x: maxX, y: maxY };
          latestPosRef.current = defaultAligned;
          return defaultAligned;
        }
        const alignedX = preferredSideRef.current === 'left' ? minX : maxX;
        const clampedY = Math.min(Math.max(prev.y, MARGIN_TOP), maxY);
        const nextPos = { x: alignedX, y: clampedY };
        latestPosRef.current = nextPos;
        return nextPos;
      });
    };

    alignForViewport();
    window.addEventListener('resize', alignForViewport);
    return () => window.removeEventListener('resize', alignForViewport);
  }, [getSafeHorizontalBounds]);

  useEffect(() => {
    return () => {
      abortReasonRef.current = 'unmount';
      activeRequestAbortRef.current?.abort();
      audioService.stop();
    };
  }, []);

  // Click outside to close chat panel
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (!isChatOpen) return;
      const target = e.target as Node;
      if (
        chatPanelRef.current &&
        !chatPanelRef.current.contains(target) &&
        mascotRef.current &&
        !mascotRef.current.contains(target)
      ) {
        setIsChatOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [isChatOpen]);

  // Auto scroll chat to bottom
  useEffect(() => {
    if (isChatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isChatOpen]);

  // Hide idle tooltip after 8 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  // --- Pointer Drag Events ---
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only primary mouse button or touch
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    // Capture pointer
    e.currentTarget.setPointerCapture(e.pointerId);

    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      posX: latestPosRef.current.x,
      posY: latestPosRef.current.y,
      hasMoved: false,
    };

    setIsDragging(true);
    setShowTooltip(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const dx = e.clientX - dragStartRef.current.pointerX;
    const dy = e.clientY - dragStartRef.current.pointerY;

    // 6px movement threshold to distinguish intentional drag from a stationary click
    if (!dragStartRef.current.hasMoved && Math.hypot(dx, dy) > 6) {
      dragStartRef.current.hasMoved = true;
    }

    if (dragStartRef.current.hasMoved) {
      const winH = window.innerHeight;
      const { minX, maxX } = getSafeHorizontalBounds();
      const minY = MARGIN_TOP;
      const maxY = Math.max(minY, winH - MASCOT_HEIGHT - getMarginBottom());

      const newX = Math.min(Math.max(dragStartRef.current.posX + dx, minX), maxX);
      const newY = Math.min(Math.max(dragStartRef.current.posY + dy, minY), maxY);

      latestPosRef.current = { x: newX, y: newY };
      setPosition({ x: newX, y: newY });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}

    setIsDragging(false);

    if (!dragStartRef.current.hasMoved) {
      // It was a click without dragging! Toggle chat panel
      setIsChatOpen((prev) => !prev);
    } else {
      // It was a drag: Snap to nearest edge smoothly and preserve position
      hasSavedPosRef.current = true;
      const snapped = snapToEdge(latestPosRef.current.x, latestPosRef.current.y);
      latestPosRef.current = snapped;
      setPosition(snapped);
      try {
        localStorage.setItem(
          STORAGE_KEY_MASCOT_POS,
          JSON.stringify({ ...snapped, side: preferredSideRef.current })
        );
      } catch {}
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {}
      setIsDragging(false);
      const snapped = snapToEdge(latestPosRef.current.x, latestPosRef.current.y);
      latestPosRef.current = snapped;
      setPosition(snapped);
    }
  };

  // --- Send Message to AI Sensei Backend (SSE Streaming with JSON fallback) ---
  const handleSendMessage = async (customPrompt?: string, removeErrorMsgId?: string) => {
    const textToSend = (customPrompt || inputText).trim();
    if (!textToSend || isLoadingReply) return;

    if (textToSend.length > MAX_INPUT_LENGTH) {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'model',
          text: `Pertanyaan terlalu panjang (maksimal ${MAX_INPUT_LENGTH.toLocaleString('id-ID')} karakter). Ringkas pertanyaanmu dulu ya.`,
          timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
          isError: true,
        },
      ]);
      return;
    }

    const nowTime = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: textToSend,
      timestamp: nowTime,
    };

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome-1' && !m.isError && !m.isStreaming)
      .slice(-6)
      .map((m) => ({
        role: m.role,
        text: m.text.slice(0, MAX_INPUT_LENGTH),
      }));

    setMessages((prev) => [
      ...(removeErrorMsgId ? prev.filter((m) => m.id !== removeErrorMsgId) : prev),
      userMsg,
    ]);
    setInputText('');
    setIsLoadingReply(true);

    const controller = new AbortController();
    abortReasonRef.current = null;
    activeRequestAbortRef.current = controller;
    const timeoutId = setTimeout(() => {
      abortReasonRef.current = 'timeout';
      controller.abort();
    }, 50000);
    const streamMsgId = `model-${Date.now()}`;
    let hasCreatedStreamBubble = false;

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream, application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          history: historyPayload,
          stream: true,
        }),
        signal: controller.signal,
      });

      const contentType = res.headers.get('content-type') || '';

      if (!res.ok) {
        clearTimeout(timeoutId);
        let data: any = null;
        try {
          data = await res.json();
        } catch {
          data = null;
        }
        const errorText = formatFriendlyHttpError(res.status, data?.error);
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            role: 'model',
            text: errorText,
            timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            isError: true,
            retryPrompt: textToSend,
          },
        ]);
        return;
      }

      if (contentType.includes('text/event-stream') && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let streamedText = '';
        let finalReceived = false;

        const processSseBlock = (rawEvent: string) => {
          const dataLines = rawEvent
            .split(/\r?\n/)
            .filter((line) => line.startsWith('data:'))
            .map((line) => line.slice(5).trimStart());
          if (dataLines.length === 0) return;

          let parsed: any = null;
          try {
            parsed = JSON.parse(dataLines.join('\n'));
          } catch {
            return;
          }

          if (parsed.type === 'chunk' && typeof parsed.delta === 'string') {
            streamedText += parsed.delta;
            if (!hasCreatedStreamBubble) {
              hasCreatedStreamBubble = true;
              setMessages((prev) => [
                ...prev,
                {
                  id: streamMsgId,
                  role: 'model',
                  text: streamedText,
                  timestamp: new Date().toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                  isStreaming: true,
                },
              ]);
            } else {
              setMessages((prev) =>
                prev.map((m) => (m.id === streamMsgId ? { ...m, text: streamedText } : m))
              );
            }
          } else if (parsed.type === 'done') {
            finalReceived = true;
            const finalText =
              typeof parsed.reply === 'string' && parsed.reply.trim()
                ? parsed.reply.trim()
                : cleanDisplaySymbols(streamedText);

            if (!hasCreatedStreamBubble) {
              hasCreatedStreamBubble = true;
              setMessages((prev) => [
                ...prev,
                {
                  id: streamMsgId,
                  role: 'model',
                  text: finalText,
                  timestamp: new Date().toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                },
              ]);
            } else {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === streamMsgId ? { ...m, text: finalText, isStreaming: false } : m
                )
              );
            }
          } else if (parsed.type === 'error') {
            finalReceived = true;
            const errMessage =
              typeof parsed.error === 'string' && parsed.error.trim()
                ? parsed.error
                : 'Layanan AI Sensei mengalami gangguan sementara. Silakan coba kirim ulang.';

            if (hasCreatedStreamBubble) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === streamMsgId
                    ? {
                        ...m,
                        text: errMessage,
                        isError: true,
                        isStreaming: false,
                        retryPrompt: textToSend,
                      }
                    : m
                )
              );
            } else {
              setMessages((prev) => [
                ...prev,
                {
                  id: `error-${Date.now()}`,
                  role: 'model',
                  text: errMessage,
                  timestamp: new Date().toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                  isError: true,
                  retryPrompt: textToSend,
                },
              ]);
            }
          }
        };

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const events = buffer.split(/\r?\n\r?\n/);
          buffer = events.pop() || '';
          for (const rawEvent of events) {
            processSseBlock(rawEvent);
          }
        }

        const remaining = (buffer + decoder.decode()).trim();
        if (remaining) {
          for (const rawEvent of remaining.split(/\r?\n\r?\n/)) {
            processSseBlock(rawEvent);
          }
        }

        clearTimeout(timeoutId);

        if (!finalReceived) {
          const cleaned = cleanDisplaySymbols(streamedText);
          if (cleaned) {
            if (hasCreatedStreamBubble) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === streamMsgId ? { ...m, text: cleaned, isStreaming: false } : m
                )
              );
            } else {
              setMessages((prev) => [
                ...prev,
                {
                  id: streamMsgId,
                  role: 'model',
                  text: cleaned,
                  timestamp: new Date().toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                },
              ]);
            }
          } else {
            setMessages((prev) => [
              ...prev,
              {
                id: `error-${Date.now()}`,
                role: 'model',
                text: 'AI Sensei tidak menerima balasan teks dari server. Silakan coba kirim ulang.',
                timestamp: new Date().toLocaleTimeString('id-ID', {
                  hour: '2-digit',
                  minute: '2-digit',
                }),
                isError: true,
                retryPrompt: textToSend,
              },
            ]);
          }
        }
        return;
      }

      clearTimeout(timeoutId);
      let data: any = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      const senseiReply = typeof data?.reply === 'string' ? data.reply.trim() : '';
      if (!senseiReply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            role: 'model',
            text: 'AI Sensei tidak menerima balasan teks dari server. Silakan coba kirim ulang.',
            timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            isError: true,
            retryPrompt: textToSend,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: streamMsgId,
          role: 'model',
          text: senseiReply,
          timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (networkOrTimeoutErr: any) {
      clearTimeout(timeoutId);

      if (abortReasonRef.current === 'reset' || abortReasonRef.current === 'unmount') {
        return;
      }

      const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;

      if (hasCreatedStreamBubble) {
        setMessages((prev) => prev.filter((m) => m.id !== streamMsgId));
      }

      if (isOffline) {
        const offlineAttempt = generateSenseiResponse(textToSend);
        const isGenericFallback = offlineAttempt.startsWith('Menarik nih pertanyaannya!');
        setMessages((prev) => [
          ...prev,
          {
            id: `offline-${Date.now()}`,
            role: 'model',
            text: isGenericFallback
              ? 'Kamu sedang offline dan server AI tidak dapat dijangkau. Periksa koneksi internetmu lalu coba lagi ya.'
              : `[Mode Kamus Offline]\n\n${offlineAttempt}`,
            timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            isError: isGenericFallback,
            retryPrompt: isGenericFallback ? textToSend : undefined,
          },
        ]);
      } else {
        const isAbort =
          networkOrTimeoutErr?.name === 'AbortError' || abortReasonRef.current === 'timeout';
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            role: 'model',
            text: isAbort
              ? 'Koneksi ke AI Sensei melewati batas waktu (timeout). Silakan coba kirim ulang pertanyaanmu.'
              : 'Gagal terhubung ke server AI Sensei. Pastikan koneksi internet lancar lalu coba lagi.',
            timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            isError: true,
            retryPrompt: textToSend,
          },
        ]);
      }
    } finally {
      activeRequestAbortRef.current = null;
      abortReasonRef.current = null;
      setIsLoadingReply(false);
    }
  };

  // Speak or stop Japanese portions cleanly from AI responses
  const handleSpeakJapanese = (msgId: string, text: string) => {
    if (speakingMsgId === msgId) {
      audioService.stop();
      setSpeakingMsgId(null);
      return;
    }
    const japaneseOnly = extractJapaneseForSpeech(text);
    if (!japaneseOnly) return;
    setSpeakingMsgId(msgId);
    audioService.speak(japaneseOnly, {
      rate: 0.9,
      onEnd: () => setSpeakingMsgId((prev) => (prev === msgId ? null : prev)),
      onError: () => setSpeakingMsgId((prev) => (prev === msgId ? null : prev)),
    });
  };

  // Determine smart chat panel position (always outside desktop sidebar)
  const safeBounds = getSafeHorizontalBounds();
  const isRightSided =
    typeof window !== 'undefined'
      ? position.x + MASCOT_WIDTH / 2 >= (safeBounds.minX + safeBounds.maxX) / 2
      : true;

  return (
    <>
      {/* Draggable Mascot Button */}
      <div
        ref={mascotRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          transition: isDragging
            ? 'none'
            : 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease',
          touchAction: 'none',
          userSelect: 'none',
          WebkitUserSelect: 'none',
        }}
        className={`fixed top-0 left-0 z-[45] flex flex-col items-center select-none group ${
          isDragging ? 'cursor-grabbing scale-105' : 'cursor-grab'
        } ${
          isSidebarOpenMobile
            ? 'opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto'
            : isChatOpen
            ? 'opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto'
            : 'opacity-100'
        }`}
        title="Klik untuk membuka AI Sensei, atau seret ke mana saja"
        role="button"
        tabIndex={isSidebarOpenMobile ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsChatOpen((prev) => !prev);
          }
        }}
        aria-label="Tutor AI Sensei Kanji Michi"
      >
        {/* Floating Speech Bubble Tooltip when idle (desktop only to keep mobile cards unobstructed) */}
        {showTooltip && !isChatOpen && !isDragging && (
          <div
            className={`hidden lg:block absolute -top-8 px-2.5 py-1 bg-[#0F1D38] dark:bg-white text-white dark:text-[#0F1D38] text-[11px] font-bold rounded-full shadow-lg whitespace-nowrap pointer-events-none border border-stone-200/20 ${
              isRightSided ? 'right-0' : 'left-0'
            }`}
          >
            <span>Ngobrol yuk! ✨</span>
            <div
              className={`absolute bottom-[-4px] w-2 h-2 bg-[#0F1D38] dark:bg-white rotate-45 ${
                isRightSided ? 'right-6' : 'left-6'
              }`}
            />
          </div>
        )}

        {/* Mascot Wrapper - Natural Original Silhouette without enclosing square box */}
        <div className="relative flex items-center justify-center filter drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)] dark:drop-shadow-[0_8px_20px_rgba(0,0,0,0.6)] group-hover:scale-108 active:scale-95 transition-transform duration-200">
          {/* Subtle natural glow following character without box */}
          <div className="absolute inset-0 -m-1 rounded-full bg-[#C8102E]/20 dark:bg-[#C8102E]/30 blur-md opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none" />

          {/* Mascot GIF - Compact on mobile so it stays clear of cards and bottom nav */}
          <img
            src={mascotGif}
            alt="AI Sensei Mascot"
            className="w-12 h-14 md:w-20 md:h-24 object-contain pointer-events-none select-none"
            draggable={false}
          />

          {/* Subtle online indicator dot attached naturally near mascot shoulder */}
          <div className="absolute top-1 right-1 flex h-3 w-3 md:h-3.5 md:w-3.5 pointer-events-none">
            <span className="relative inline-flex rounded-full h-3 w-3 md:h-3.5 md:w-3.5 bg-emerald-500 border-2 border-white dark:border-[#090D16] shadow-xs" />
          </div>
        </div>
      </div>

      {/* Mobile Backdrop behind AI Chat Sheet */}
      {isChatOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsChatOpen(false)}
          className="fixed inset-0 z-[70] bg-black/35 backdrop-blur-[1px] md:hidden animate-fade-in motion-reduce:animate-none"
        />
      )}

      {/* Floating AI Chat Panel */}
      {isChatOpen && (
        <div
          ref={chatPanelRef}
          style={{
            zIndex: 75,
            ...(!isRightSided && typeof window !== 'undefined' && window.innerWidth >= 768
              ? { left: `${safeBounds.minX}px` }
              : {}),
          }}
          className={`fixed inset-x-3 bottom-[80px] md:bottom-6 md:inset-x-auto w-auto md:w-[420px] max-w-[calc(100vw-24px)] h-[min(520px,calc(100dvh-156px))] md:h-[min(540px,82dvh)] bg-white dark:bg-[#131B2E] rounded-3xl shadow-2xl border border-stone-200 dark:border-stone-700/90 flex flex-col overflow-hidden animate-modal-pop motion-reduce:animate-none ${
            isRightSided ? 'md:right-6' : 'md:left-6'
          }`}
        >
          {/* Panel Header */}
          <div className="p-3.5 sm:p-4 bg-linear-to-r from-[#0F1D38] to-[#1E2D4A] text-white flex items-center justify-between shrink-0 shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden bg-white/10 p-0.5 border border-white/20 shrink-0">
                <img
                  src={mascotGif}
                  alt="Sensei"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-sm tracking-tight leading-tight">Sensei Kanji Michi</h3>
                  <span className="text-[10px] font-semibold px-1.5 py-0.2 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded">
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-stone-300 font-normal leading-tight">
                  Teman Belajar Bahasa Jepangmu
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  abortReasonRef.current = 'reset';
                  activeRequestAbortRef.current?.abort();
                  activeRequestAbortRef.current = null;
                  audioService.stop();
                  setSpeakingMsgId(null);
                  setIsLoadingReply(false);
                  setMessages([INITIAL_WELCOME_MSG]);
                }}
                className="min-w-[38px] min-h-[38px] flex items-center justify-center text-stone-300 hover:text-white hover:bg-white/15 rounded-lg transition-colors cursor-pointer"
                aria-label="Bersihkan riwayat chat"
                title="Bersihkan riwayat chat"
              >
                <RotateCcw size={16} />
              </button>
              <button
                type="button"
                onClick={() => setIsChatOpen(false)}
                className="min-w-[38px] min-h-[38px] flex items-center justify-center text-stone-300 hover:text-white hover:bg-white/15 rounded-lg transition-colors cursor-pointer"
                aria-label="Tutup panel chat"
                title="Tutup panel chat"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Quick Suggestions Horizontal Scroll */}
          <div className="px-3 py-2 bg-stone-50 dark:bg-[#18233C] border-b border-stone-200 dark:border-stone-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0 scroll-pl-3">
            <span className="hidden sm:inline text-[10px] font-bold text-stone-400 dark:text-stone-400 uppercase tracking-wider shrink-0 pl-1">
              Topik:
            </span>
            {QUICK_TOPICS.map((topic, idx) => (
              <button
                key={idx}
                type="button"
                disabled={isLoadingReply}
                onClick={() => handleSendMessage(topic)}
                className="text-xs px-2.5 py-1 bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-[#FDF2F4] dark:hover:bg-stone-700 hover:text-[#C8102E] dark:hover:text-rose-400 border border-stone-200 dark:border-stone-700 rounded-full whitespace-nowrap transition-all shrink-0 shadow-2xs hover:scale-102 disabled:opacity-50"
              >
                {topic}
              </button>
            ))}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto overscroll-contain p-3 sm:p-4 space-y-3.5 bg-[#FAF8F5]/60 dark:bg-[#0E1524]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              const hasJpSpeech = !isUser && !msg.isError && JAPANESE_SCRIPT_REGEX.test(msg.text);
              return (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-lg overflow-hidden shrink-0 mt-0.5 bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700">
                      <img src={mascotGif} alt="Sensei" className="w-full h-full object-contain" />
                    </div>
                  )}

                  <div className="max-w-[85%] min-w-0 space-y-1">
                    <div
                      className={`p-3 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-2xs break-words ${
                        isUser
                          ? 'bg-[#0F1D38] dark:bg-[#C8102E] text-white rounded-tr-none'
                          : msg.isError
                          ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800/80 rounded-tl-none'
                          : 'bg-white dark:bg-[#18233C] text-stone-800 dark:text-stone-100 border border-stone-200/90 dark:border-stone-700/80 rounded-tl-none'
                      }`}
                    >
                      {msg.isError && (
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-rose-700 dark:text-rose-300 mb-1">
                          <AlertCircle size={13} className="shrink-0" />
                          <span>Kendala Koneksi AI</span>
                        </div>
                      )}

                      <div className="whitespace-pre-wrap font-sans space-y-1.5 break-words">
                        {cleanDisplaySymbols(msg.text)}
                        {msg.isStreaming && (
                          <span className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-[#C8102E] animate-pulse rounded-xs" />
                        )}
                      </div>

                      {/* Retry action when AI request failed */}
                      {msg.isError && msg.retryPrompt && (
                        <div className="pt-2 mt-2 border-t border-rose-200/80 dark:border-rose-800/60 flex items-center justify-between text-[11px]">
                          <button
                            type="button"
                            disabled={isLoadingReply}
                            onClick={() => handleSendMessage(msg.retryPrompt, msg.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                          >
                            <RotateCcw size={12} />
                            <span>Coba lagi</span>
                          </button>
                          <span className="font-mono text-[10px] text-rose-500 dark:text-rose-400">
                            {msg.timestamp}
                          </span>
                        </div>
                      )}

                      {/* Listen audio action for AI answers containing Japanese text */}
                      {!isUser && !msg.isError && !msg.isStreaming && (
                        <div className="pt-2 mt-2 border-t border-stone-100 dark:border-stone-700/70 flex items-center justify-between text-[11px] text-stone-400">
                          {hasJpSpeech ? (
                            <button
                              type="button"
                              onClick={() => handleSpeakJapanese(msg.id, msg.text)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 transition-colors font-medium cursor-pointer"
                              title={
                                speakingMsgId === msg.id
                                  ? 'Hentikan suara pelafalan'
                                  : 'Dengarkan pelafalan bahasa Jepang'
                              }
                            >
                              {speakingMsgId === msg.id ? (
                                <>
                                  <Square size={12} className="text-[#C8102E] fill-[#C8102E]" />
                                  <span>Berhenti</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 size={13} className="text-[#C8102E]" />
                                  <span>Dengarkan Pelafalan</span>
                                </>
                              )}
                            </button>
                          ) : (
                            <span className="text-[10px] text-stone-400">Sensei Kanji Michi</span>
                          )}
                          <span className="font-mono text-[10px]">{msg.timestamp}</span>
                        </div>
                      )}
                    </div>

                    {isUser && (
                      <div className="text-[10px] text-stone-400 text-right font-mono pr-1">
                        {msg.timestamp}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isLoadingReply && !messages.some((m) => m.isStreaming) && (
              <div className="flex gap-2.5 justify-start animate-slide-up-reveal motion-reduce:animate-none">
                <div className="w-7 h-7 rounded-lg overflow-hidden shrink-0 bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700">
                  <img src={mascotGif} alt="Sensei" className="w-full h-full object-contain" />
                </div>
                <div className="p-3 bg-white dark:bg-[#18233C] border border-stone-200 dark:border-stone-700 rounded-2xl rounded-tl-none shadow-2xs space-y-2 min-w-[180px]">
                  <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 font-medium">
                    <span className="inline-block w-2 h-2 rounded-full bg-[#C8102E] animate-pulse" />
                    <span>Sensei sedang mengetik...</span>
                  </div>
                  <SkeletonLine className="h-2.5 w-36 rounded bg-stone-200 dark:bg-stone-700/70" />
                  <SkeletonLine className="h-2.5 w-24 rounded bg-stone-100 dark:bg-stone-700/50" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box Footer */}
          <div className="p-3 bg-white dark:bg-[#131B2E] border-t border-stone-200 dark:border-stone-800 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                maxLength={MAX_INPUT_LENGTH}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Tanya apa saja ke Sensei..."
                disabled={isLoadingReply}
                className="flex-1 min-w-0 px-3.5 py-2.5 bg-stone-100 dark:bg-stone-800/80 text-stone-900 dark:text-white rounded-xl text-xs sm:text-sm border border-stone-200 dark:border-stone-700 focus:outline-none focus:ring-2 focus:ring-[#C8102E] transition-all"
              />

              <button
                type="submit"
                disabled={!inputText.trim() || isLoadingReply}
                className={`min-w-[44px] min-h-[44px] p-2.5 rounded-xl transition-all flex items-center justify-center shrink-0 ${
                  inputText.trim() && !isLoadingReply
                    ? 'bg-[#C8102E] hover:bg-[#A00C24] text-white shadow-md active:scale-95 cursor-pointer'
                    : 'bg-stone-200 dark:bg-stone-800 text-stone-400 dark:text-stone-600 cursor-not-allowed'
                }`}
                aria-label="Kirim pertanyaan"
                title="Kirim pertanyaan"
              >
                <Send size={16} />
              </button>
            </form>
            {inputText.length > 1200 && (
              <div className="mt-1 text-right text-[10px] text-stone-400 font-mono">
                {inputText.length}/{MAX_INPUT_LENGTH}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
