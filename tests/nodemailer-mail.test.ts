import { config } from "@mosconautas/config";
import { JestMock } from "@mosconautas/test";
import { NodeMailerMail } from "../src";

describe(NodeMailerMail.name, () => {
    let sut: NodeMailerMail;

    beforeEach(() => {
        sut = new NodeMailerMail(
            config({
                from: "any_from",
                connection: "any_connection",
            })
        );
    });

    it("Should throw if from is not provided and not configured", async () => {
        const sut = new NodeMailerMail({
            connection: "any_connection",
        } as any);

        await expect(sut.sendMail({ to: "any_to", subject: "any_subject", body: "any_body" })).rejects.toThrow();
    });

    it("Should throw if connection is not provided and not configured", async () => {
        const sut = new NodeMailerMail({
            from: "any_from",
        } as any);

        await expect(sut.sendMail({ to: "any_to", subject: "any_subject", body: "any_body" })).rejects.toThrow();
    });

    it("Should send email with correct params", async () => {
        const sendMailSpy = JestMock.create();
        const makeTransporter = JestMock.on(sut, "makeTransporter");

        sendMailSpy.mockValueOnce({ messageId: "any_message_id", rejected: [] });
        makeTransporter.mockValueOnce({ sendMail: sendMailSpy });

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
