import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import amqplib, { Channel, Connection } from "amqplib";

@Injectable()
export class RabbitService implements OnModuleInit, OnModuleDestroy {
  private connection?: Connection;
  private channel?: Channel;

  async onModuleInit(): Promise<void> {
    const url = process.env.RABBIT_URL ?? "amqp://localhost:5672";
    this.connection = await amqplib.connect(url);
    this.channel = await this.connection.createChannel();
  }

  async onModuleDestroy(): Promise<void> {
    if (this.channel) {
      await this.channel.close();
    }
    if (this.connection) {
      await this.connection.close();
    }
  }

  async publish(queue: string, payload: Record<string, unknown>): Promise<void> {
    if (!this.channel) {
      throw new Error("Rabbit channel not initialized");
    }
    await this.channel.assertQueue(queue, { durable: true });
    this.channel.sendToQueue(queue, Buffer.from(JSON.stringify(payload)), {
      persistent: true
    });
  }

  async consume(
    queue: string,
    handler: (payload: Record<string, unknown>) => Promise<void>
  ): Promise<void> {
    if (!this.channel) {
      throw new Error("Rabbit channel not initialized");
    }
    await this.channel.assertQueue(queue, { durable: true });
    await this.channel.consume(queue, async (message) => {
      if (!message) {
        return;
      }
      try {
        const payload = JSON.parse(message.content.toString()) as Record<
          string,
          unknown
        >;
        await handler(payload);
        this.channel?.ack(message);
      } catch (error) {
        this.channel?.nack(message, false, false);
      }
    });
  }
}

