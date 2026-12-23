export interface UserDoc {
  _id: Date;
  email: string;
  passwordHash: string;
  isActive: boolean;
  createdAt: Date;
}
