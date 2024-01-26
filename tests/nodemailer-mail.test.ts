import { InMemoryConfiguration } from "@mosconautas/config";
import { JestMock, JestSpy } from "@mosconautas/test";
import { NodeMailerMail } from "../src";

describe(NodeMailerMail.name, () => {
	let config: InMemoryConfiguration;
	let sut: NodeMailerMail;

	beforeEach(() => {
		config = new InMemoryConfiguration({
			"mail.from": "any_from",
			"mail.connection": "any_connection",
		});
		sut = new NodeMailerMail(config);
	});

	it("Should throw if from is not provided and not configured", async () => {
		await config.unset("mail.from");

		await expect(sut.sendMail({ to: "any_to", subject: "any_subject", body: "any_body" })).rejects.toThrow();
	});

	it("Should throw if connection is not provided and not configured", async () => {
		await config.unset("mail.connection");

		await expect(sut.sendMail({ to: "any_to", subject: "any_subject", body: "any_body" })).rejects.toThrow();
	});

	it("Should send email with correct params", async () => {
		const sendMailSpy = JestMock.create();
		const makeTransporter = JestSpy.on(sut, "makeTransporter");

		sendMailSpy.mockValueOnce({ messageId: "any_message_id", rejected: [] });
		makeTransporter.mockReturnValueOnce({ sendMail: sendMailSpy } as any);

		await sut.sendMail({
			to: "any_to",
			subject: "any_subject",
			body: "any_body",
		});

		sendMailSpy.assert({
			from: "any_from",
			to: "any_to",
			subject: "any_subject",
			html: "any_body",
		});
	});
});
