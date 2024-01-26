import { JestMock } from "@mosconautas/test";
import type { IMail } from "../src";

export class MailMock extends JestMock implements IMail {
    public get sendMail(): jest.Mock {
        return this.that;
    }
}
