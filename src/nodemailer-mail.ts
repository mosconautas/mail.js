import { IConfiguration } from "@mosconautas/config";
import { DomainException } from "@mosconautas/error";
import { IPusher, Message } from "@mosconautas/push";
import { createTransport, type Transporter } from "nodemailer";
import type { IMail, IMailSender } from "./mail";

export class NodeMailerMail implements IMail, IPusher {
    constructor(private readonly _config: IConfiguration) {}

    public async send(token: string, message: Message): Promise<string> {
        return await this.sendMail({
            to: token,
            body: message.notification.body,
            subject: message.notification.title ?? "No subject",
        }).then((response) => response.messageId);
    }

    public each(messages: Array<Message & { token: string }>): Promise<string[]> {
        return Promise.all(messages.map((message) => this.send(message.token, message)));
    }

    public async multicast(tokens: string[], message: Message): Promise<string[]> {
        return await this.sendMail({
            to: tokens,
            body: message.notification.body,
            subject: message.notification.title ?? "No subject",
        }).then((response) => [response.messageId]);
    }

    public async sendMail(input: IMailSender.Input): Promise<IMailSender.Output> {
        if (!input.from && !this._config.has("from")) {
            throw new DomainException("Nodemailer configuration not found");
        }

        const response = await this.makeTransporter().sendMail({
            from: input.from ?? this._config.get("from")!,
            to: input.to,
            subject: input.subject,
            html: input.body,
        });

        return {
            messageId: response.messageId,
            rejected: response.rejected,
        };
    }

    public makeTransporter(): Transporter {
        if (!this._config.has("connection")) {
            throw new DomainException("Nodemailer configuration not found");
        }

        return createTransport(this._config.get("connection")!);
    }
}
