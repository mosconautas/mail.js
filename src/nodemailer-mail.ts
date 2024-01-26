import { IConfiguration } from "@mosconautas/config";
import { DomainError } from "@mosconautas/error";
import { createTransport, type Transporter } from "nodemailer";
import { IMail, IMailSender } from "./mail";

export class NodeMailerMail implements IMail {
	constructor(private readonly _config: IConfiguration) {}

	public async sendMail(input: IMailSender.Input): Promise<IMailSender.Output> {
		if (!input.from && !this._config.get("mail.from")) {
			throw new DomainError("Nodemailer configuration not found");
		}

		const response = await this.makeTransporter().sendMail({
			from: input.from ?? this._config.get("mail.from")!,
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
		if (!this._config.has("mail.connection")) {
			throw new DomainError("Nodemailer configuration not found");
		}

		return createTransport(this._config.get("mail.connection")!);
	}
}
