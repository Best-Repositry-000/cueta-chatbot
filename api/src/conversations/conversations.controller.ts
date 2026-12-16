import { Body, Controller, Delete, Get, Param, Patch, Post, UseInterceptors } from '@nestjs/common';
import { ConversationService } from './conversations.service';
import { Conversations } from './conversations.entity';
import { Message } from './message.entity';
import { responseInterceptor } from '../middleware/responseInterceptor';

@Controller('v1/conversations')
@UseInterceptors(responseInterceptor)
export class ConversationController {
    constructor(private readonly conversationService: ConversationService) { }

    @Post()
    async createConversation(@Body() conversation: Conversations) {
        return this.conversationService.createConversation;
    }

    @Get()
    async getConversations(): Promise<Conversations[]> {
        return this.conversationService.getConversations();
    }

    @Get(':userId')
    async getConversationsByUserId(@Param('userId') userId: number): Promise<Conversations[] | undefined> {
        return this.conversationService.getConversationsByUserId(userId);
    }

    @Patch(':Id')
    async patchConversation(
        @Param('Id') conversationId: number,
        @Body() updatedConversation: Partial<Conversations>,
    ): Promise<Conversations | undefined> {
        return this.conversationService.patchConversation(conversationId, updatedConversation);
    }

    @Delete(':Id')
    async deleteConversation(@Param('Id') conversationId: number): Promise<boolean> {
        return this.conversationService.deleteConversation(conversationId);
    }

    @Post(':conversationId/messages')
    async addMessage(
        @Param('conversationId') conversationId: number,
        @Body() message: Message,
    ): Promise<Message | undefined> {
        return this.conversationService.addMessage(conversationId, message);
    }

    @Get(':conversationId/messages')
    async getMessagesByConversationId(@Param('conversationId') conversationId: number): Promise<Message[] | undefined> {
        return this.conversationService.getMessagesByConversationId(conversationId);
    }
}