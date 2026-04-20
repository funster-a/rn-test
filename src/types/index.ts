export type UserRole = 'customer' | 'carrier';

export interface RegistrationForm {
  fullName: string;
  birthDate: Date;
  citizenship: string;
  phone: string;
  iin: string;
  idSeriesNumber: string;
  idIssueDate: Date;
  idIssuedBy: string;
  driverLicenseNumber?: string;
  driverLicenseCategory?: string;
  driverLicenseIssueDate?: Date;
}

export interface StoredProfile extends RegistrationForm {
  role: UserRole;
  companyName: string;
}

export const STORAGE_KEYS = {
  PROFILE: 'transline_profile',
  DRAFT: 'transline_draft',
  LANGUAGE: 'transline_language',
  PHONE: 'transline_phone',
  ROLE: 'transline_role',
} as const;

export type RootStackParamList = {
  Phone: undefined;
  Role: { phone: string };
  Otp: { phone: string; role: UserRole };
  Registration: { phone?: string; role?: UserRole; draft?: Partial<RegistrationForm> };
  CreatePassword: { phone?: string; role?: UserRole };
  PinCode: undefined;
  MainTabs: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Orders: undefined;
  CreateOrder: undefined;
  Notifications: undefined;
  ProfileTab: undefined;
};
