export interface IMail extends IMailSender {}

export interface IMailSender {
    sendMail(input: IMailSender.Input): Promise<IMailSender.Output>;
}

export namespace IMailSender {
    export interface Input {
        to: string | string[];
        from?: string;
        subject: string;
        body?: string;
    }

    export interface Output {
        messageId: string;
        rejected: string[];
    }
}
