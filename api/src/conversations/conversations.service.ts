import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Conversations } from './conversations.entity';
import { Message } from './message.entity';

@Injectable()
export class ConversationService {
    constructor(
        @InjectRepository(Conversations)
        private readonly conversationsRepository: Repository<Conversations>,
        @InjectRepository(Message)
        private readonly messagesRepository: Repository<Message>,
    ) {}

    async createConversation(conversation: Partial<Conversations>): Promise<string> {
        const newConversation = this.conversationsRepository.create(conversation);
        await this.conversationsRepository.save(newConversation);
        return 'Conversation created successfully';
    }

    async getConversations(): Promise<Conversations[]> {
        return this.conversationsRepository.find({});
    }

    async getConversationsByUserId(userId: number): Promise<Conversations[]> {
        return this.conversationsRepository.find({
            where: { user: { id: userId } }
        });
    }

    async patchConversation(
        conversationId: number,
        updatedConversation: Partial<Conversations>,
    ): Promise<Conversations> {
        const conversation = await this.conversationsRepository.findOne({
            where: { id: conversationId },
        });
        if (!conversation) {
            throw new Error('Conversation not found');
        }
        Object.assign(conversation, updatedConversation);
        return this.conversationsRepository.save(conversation);
    }

    async deleteConversation(conversationId: number): Promise<boolean> {
        const result = await this.conversationsRepository.delete(conversationId);
        if (!result.affected) {
            throw new Error('Conversation not found');
        }
        return true;
    }

    async addMessage(conversationId: number, message: Partial<Message>): Promise<Message> {
        const conversation = await this.conversationsRepository.findOne({
            where: { id: conversationId },
        });
        if (!conversation) {
            throw new Error('Conversation not found');
        }
        const newMessage = this.messagesRepository.create({ ...message, conversation });
        return this.messagesRepository.save(newMessage);
    }

    async getMessagesByConversationId(conversationId: number): Promise<Message[]> {
        const conversation = await this.conversationsRepository.findOne({
            where: { id: conversationId },
        });
        if (!conversation) {
            throw new Error('Conversation not found');
        }
        return this.messagesRepository.find({
            where: { conversation: { id: conversationId } },
            order: { id: 'ASC' },
        });
    }
}