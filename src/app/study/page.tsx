'use client';

import { AppHeader } from "@/components/app-header";
import { ChatSidebar, type ChatItem } from "@/components/chat-sidebar";
import { StudyTool } from "@/components/study-tool";
import {
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import { useState, useEffect } from "react";

export default function StudyPage() {
    const [chatHistory, setChatHistory] = useState<ChatItem[]>([]);
    const [activeChatId, setActiveChatId] = useState<string | null>(null);

    // Load chat history from local storage on mount
    useEffect(() => {
        try {
            const savedHistory = localStorage.getItem('chatHistory');
            if (savedHistory) {
                const parsedHistory: ChatItem[] = JSON.parse(savedHistory);
                // Make sure date objects are correctly parsed
                const historyWithDates = parsedHistory.map(item => ({...item, date: new Date(item.date)}));
                setChatHistory(historyWithDates);
            }
        } catch (error) {
            console.error("Could not load chat history from local storage", error);
        }
    }, []);

    // Save chat history to local storage whenever it changes
    useEffect(() => {
        try {
            localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
        } catch (error) {
            console.error("Could not save chat history to local storage", error);
        }
    }, [chatHistory]);

    const handleNewChatItem = (item: ChatItem) => {
        setChatHistory(prev => {
            const newHistory = [item, ...prev];
            // remove duplicates by id
            return newHistory.filter((v,i,a)=>a.findIndex(t=>(t.id === v.id))===i)
        });
        setActiveChatId(item.id);
    };

    const activeChat = chatHistory.find(chat => chat.id === activeChatId);


    return (
        <>
            <Sidebar>
                <ChatSidebar chatHistory={chatHistory} activeChatId={activeChatId} setActiveChatId={setActiveChatId} />
            </Sidebar>
            <SidebarInset>
                <div className="flex flex-col h-dvh bg-background">
                    <AppHeader />
                    <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-hidden">
                        <StudyTool onNewSummary={handleNewChatItem} activeChat={activeChat} />
                    </main>
                </div>
            </SidebarInset>
        </>
    );
}
