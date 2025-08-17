// contact-form.model.ts
export class ContactForm {
message: any;
  constructor(
    public name: string = '',
    public email: string = '',
    public phone: string = '',
    public comments: string = ''
  ) {}
}
