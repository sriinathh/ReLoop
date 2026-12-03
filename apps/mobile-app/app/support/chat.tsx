// @reloop/mobile-app — AI Support Chat Screen (premium UI)
import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';

import { GlassCard, ScreenHeader } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

type Message = {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
};

const SUGGESTIONS = ['Scrap Rates', 'UPI Withdrawal', 'Failed Scan Help'];

export default function ChatSupportScreen(): React.JSX.Element {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: "Hi Arpitha! I am EcoBot, your ReLoop AI Assistant. How can I help you recycle smart today?",
      time: '10:00 AM',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Simulate bot response
    setTimeout(() => {
      let botResponseText = "Thanks for asking! I'm verifying that information with our database. Could you please specify which material type you are referring to?";
      if (text.toLowerCase().includes('rate') || text.toLowerCase().includes('scrap')) {
        botResponseText = "You can view today's scrap rates directly on the dashboard home screen or the Recycling Centers finder page. Current PET Plastic is ₹18.50/kg.";
      } else if (text.toLowerCase().includes('withdraw') || text.toLowerCase().includes('upi')) {
        botResponseText = "To withdraw, navigate to the Wallet tab, click on 'Withdraw', enter the amount (min ₹50), and select your UPI or Bank Account.";
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botResponseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1200);
  };

  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  return (
    <KeyboardAvoidingView
      style={styles.safe}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenHeader title="AI Eco Assistant" showBack />

      {/* Messages Scroll Area */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((m) => {
          const isBot = m.sender === 'bot';
          return (
            <View
              key={m.id}
              style={[styles.messageRow, isBot ? styles.rowBot : styles.rowUser]}
            >
              {isBot && (
                <View style={styles.botAvatar}>
                  <Text style={styles.botAvatarEmoji}>🤖</Text>
                </View>
              )}
              <View style={[styles.bubble, isBot ? styles.bubbleBot : styles.bubbleUser]}>
                <Text style={[styles.messageText, isBot ? styles.textBot : styles.textUser]}>
                  {m.text}
                </Text>
                <Text style={[styles.timeText, isBot ? styles.timeBot : styles.timeUser]}>
                  {m.time}
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Suggestions and Input area */}
      <View style={styles.bottomArea}>
        {/* Suggestion Chips */}
        <View style={styles.suggestionsRow}>
          {SUGGESTIONS.map((s) => (
            <TouchableOpacity
              key={s}
              activeOpacity={0.8}
              onPress={() => sendMessage(s)}
              style={styles.suggestionChip}
            >
              <Text style={styles.suggestionText}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Text Input Row */}
        <GlassCard padding={8} style={styles.inputCard}>
          <View style={styles.inputRow}>
            <TextInput
              placeholder="Ask EcoBot anything..."
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={() => sendMessage(inputText)}
              style={styles.textInput}
            />
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => sendMessage(inputText)}
              style={styles.sendBtn}
            >
              <Text style={styles.sendIcon}>➔</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: SPACING.base, paddingVertical: SPACING.base },

  // Message bubble styling
  messageRow: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
    alignItems: 'flex-end',
    gap: SPACING.sm,
    maxWidth: '85%',
  },
  rowBot: {
    alignSelf: 'flex-start',
  },
  rowUser: {
    alignSelf: 'flex-end',
  },
  botAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botAvatarEmoji: {
    fontSize: 18,
  },
  bubble: {
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  bubbleBot: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderBottomLeftRadius: 2,
  },
  bubbleUser: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 2,
  },
  messageText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    lineHeight: 20,
  },
  textBot: {
    color: COLORS.text,
  },
  textUser: {
    color: '#FFFFFF',
  },
  timeText: {
    fontFamily: FONTS.regular,
    fontSize: 8,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  timeBot: {
    color: COLORS.textTertiary,
  },
  timeUser: {
    color: 'rgba(255,255,255,0.7)',
  },

  // Suggestion row & Input
  bottomArea: {
    paddingHorizontal: SPACING.base,
    paddingBottom: Platform.OS === 'ios' ? 24 : SPACING.md,
  },
  suggestionsRow: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
    justifyContent: 'center',
  },
  suggestionChip: {
    backgroundColor: COLORS.primaryLighter,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
  },
  suggestionText: {
    fontFamily: FONTS.medium,
    fontSize: 10,
    color: COLORS.primary,
  },
  inputCard: {
    ...SHADOWS.md,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInput: {
    flex: 1,
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    paddingHorizontal: SPACING.sm,
    height: 40,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendIcon: {
    color: '#FFFFFF',
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.md,
  },
});
