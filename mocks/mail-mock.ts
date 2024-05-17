import { JestMock } from "@mosconautas/test";
import type { IMailSender } from "../src";

export class MailSenderMock extends JestMock implements IMailSender {
    public get sendMail(): jest.Mock {
        return this.that;
    }
}
