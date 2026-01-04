"use client";

import {
  Folder,
  FolderPlus,
  MessageSquare,
  PlusCircle,
  History,
} from 'lucide-react';
import { Button } from './ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import {
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from './ui/sidebar';
import { group } from 'console';

export type ChatItem = {
  id: string;
  title: string;
  summary: string;
  date: Date;
};

type ChatHistory = {
  [period: string]: ChatItem[];
}

export function ChatSidebar({ chatHistory, activeChatId, setActiveChatId }: { chatHistory: ChatItem[], activeChatId: string | null, setActiveChatId: (id: string | null) => void }) {
  
  const groupedChatHistory = chatHistory.reduce((acc, chat) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    let period: string;

    if (chat.date >= today) {
      period = 'Today';
    } else if (chat.date >= yesterday) {
      period = 'Yesterday';
    } else if (chat.date >= sevenDaysAgo) {
      period = 'Previous 7 Days';
    } else {
      period = 'Older';
    }

    if (!acc[period]) {
      acc[period] = [];
    }
    acc[period].push(chat);
    return acc;
  }, {} as ChatHistory);

  const periods = ['Today', 'Yesterday', 'Previous 7 Days', 'Older'];


  return (
    <>
      <SidebarHeader>
        <div className="flex gap-2">
            <Button variant="outline" className="flex-1 justify-start" onClick={() => setActiveChatId(null)}>
              <PlusCircle className="mr-2" />
              New Chat
            </Button>
            <Button variant="outline" size="icon">
              <FolderPlus />
            </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <div className="flex items-center gap-2 px-2 py-1 text-sm font-medium text-muted-foreground">
            <History className="h-4 w-4" />
            <span>Chat History</span>
          </div>

          <Accordion type="multiple" defaultValue={['Today']} className="w-full">
            {periods.map((period) => {
              if (groupedChatHistory[period]) {
                return (
                  <AccordionItem value={period} key={period}>
                    <AccordionTrigger className="px-2 text-xs hover:no-underline">
                      {period}
                    </AccordionTrigger>
                    <AccordionContent>
                      <SidebarMenu>
                        {groupedChatHistory[period].map((chat) => (
                          <SidebarMenuItem key={chat.id} onClick={() => setActiveChatId(chat.id)}>
                            <SidebarMenuButton
                              className="justify-start"
                              variant="ghost"
                              size="sm"
                              isActive={chat.id === activeChatId}
                            >
                              <MessageSquare />
                              <span className="truncate">{chat.title}</span>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        ))}
                      </SidebarMenu>
                    </AccordionContent>
                  </AccordionItem>
                )
              }
              return null;
            })}
          </Accordion>
        </SidebarGroup>
      </SidebarContent>
    </>
  );
}
