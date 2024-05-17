import { IConfiguration } from "@mosconautas/config";
import { DomainException } from "@mosconautas/error";
import { createTransport, type Transporter } from "nodemailer";
import type { IMail, IMailSender } from "./mail";

export class NodeMailerMail implements IMail {
    constructor(private readonly _config: IConfiguration) {}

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
