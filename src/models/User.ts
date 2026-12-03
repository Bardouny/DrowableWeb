import {
  postApiAccounts,
  postApiAccountsActivate,
  postApiAccountsLogin,
  postApiAccountsResendVerificationCode,
  type postApiAccountsActivateResponse,
  type postApiAccountsResponse,
} from "../api/generated/accounts/accounts";
import type {
  ActivateAccountCommand,
  CreateAccountCommand,
  LoginCommand,
  ResendVerificationCodeCommand,
} from "../api/generated/models";
import { Authontication } from "./Authontication";
import type { Country } from "./Country";
import { PersonalInfo, type GenderType } from "./PersonalInfo";
import { Profile } from "./Profile";

export const MAX_VERIFICATION_CODE_RESENDS = 3;

export type NewUserInput = {
  userName: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: Country;
  dateOfBirth?: Date | null;
  gender?: GenderType | null;
  enablesNotification?: boolean;
};

export class User {
  userId!: string;
  userName!: string;
  passwordHash!: string;
  createdAt!: Date;
  lastLoginAt?: Date | null;
  enablesNotification!: boolean;
  isActive!: boolean;
  personalInfoId!: string;
  profileId!: string;
  authonticationId!: string;
  authontication!: import("./Authontication").Authontication;
  chatMessages: import("./ChatMessage").ChatMessage[] = [];
  connectionRecieverUsers: import("./Connection").Connection[] = [];
  connectionSenderUsers: import("./Connection").Connection[] = [];
  personalInfo!: import("./PersonalInfo").PersonalInfo;
  profile!: import("./Profile").Profile;
  projectEnrollmentEnrolledUsers: import("./ProjectEnrollment").ProjectEnrollment[] = [];
  projectEnrollmentSenderUsers: import("./ProjectEnrollment").ProjectEnrollment[] = [];
  projects: import("./Project").Project[] = [];
  userVerificationCodes: import("./UserVerificationCode").UserVerificationCode[] = [];
  verificationCodeResendCount = 0;

  constructor(init?: Partial<User>) {
    Object.assign(this, init);
  }

  static async login(email: string, password: string, options?: RequestInit): Promise<User> {
    const command: LoginCommand = {
      email: email.trim(),
      password,
    };

    const response = await postApiAccountsLogin(command, options);
    if (response.status < 200 || response.status >= 300) {
      throw new Error(`Login failed with status ${response.status}.`);
    }

    return User.fromLoginResponse(response.data);
  }

  private static fromLoginResponse(data: unknown): User {
    if (!isRecord(data) || typeof data["validationResult"] !== "string") {
      throw new Error("Login response did not include a valid validation result.");
    }

    if (data["validationResult"].trim()) {
      throw new Error(data["validationResult"]);
    }

    if (!isRecord(data["user"])) {
      throw new Error("Login response did not include a valid user.");
    }

    const userData = data["user"];
    const userId = requiredString(userData, "userId");
    const userName = requiredString(userData, "userName");
    const email = requiredString(userData, "email");
    const firstName = requiredString(userData, "firstName");
    const lastName = requiredString(userData, "lastName");
    const profileHeadline = requiredString(userData, "profileHeadline");
    const bio = userData["bio"];
    const profileImageLink = userData["profileImageLink"];
    const lastLoginAt = userData["lastLoginAt"];

    if (typeof bio !== "string") {
      throw new Error("Login response included an invalid user bio.");
    }
    if (profileImageLink !== null && typeof profileImageLink !== "string") {
      throw new Error("Login response included an invalid profile image link.");
    }

    let parsedLastLoginAt: Date | null = null;
    if (typeof lastLoginAt === "string") {
      parsedLastLoginAt = new Date(lastLoginAt);
      if (Number.isNaN(parsedLastLoginAt.getTime())) {
        throw new Error("Login response included an invalid last login date.");
      }
    } else if (lastLoginAt !== null) {
      throw new Error("Login response included an invalid last login date.");
    }

    return new User({
      userId,
      userName,
      lastLoginAt: parsedLastLoginAt,
      authontication: new Authontication({ email }),
      personalInfo: new PersonalInfo({ firstName, lastName }),
      profile: new Profile({ headLine: profileHeadline, bio, profileImageLink }),
    });
  }

  static New(input: NewUserInput): User {
    const userId = "";
    const authonticationId = crypto.randomUUID();
    const personalInfoId = crypto.randomUUID();
    const profile = new Profile();

    const user = new User({
      userId,
      userName: input.userName.trim(),
      createdAt: new Date(),
      lastLoginAt: null,
      enablesNotification: input.enablesNotification ?? false,
      isActive: false,
      personalInfoId,
      profileId: profile.profileId,
      authonticationId,
      authontication: new Authontication({
        authonticationId,
        email: input.email.trim(),
        phone: input.phone.trim(),
      }),
      personalInfo: new PersonalInfo({
        personalInfoId,
        firstName: input.firstName.trim(),
        lastName: input.lastName.trim(),
        dateOfBirth: input.dateOfBirth ?? null,
        gender: input.gender ?? null,
        countryId: input.country.countryId,
        country: input.country,
      }),
      profile,
    });

    user.authontication.user = user;
    user.personalInfo.user = user;
    user.personalInfo.country.personalInfos.push(user.personalInfo);
    user.profile.user = user;

    return user;
  }

  async createAccount(password: string, options?: RequestInit): Promise<postApiAccountsResponse> {
    const command: CreateAccountCommand = {
      firstName: this.personalInfo.firstName,
      lastName: this.personalInfo.lastName,
      dateOfBirth: this.personalInfo.dateOfBirth?.toISOString().slice(0, 10) ?? null,
      gender: this.personalInfo.gender ?? null,
      countryId: this.personalInfo.countryId,
      email: this.authontication.email,
      phone: this.authontication.phone,
      userName: this.userName,
      password,
      enableNotifications: this.enablesNotification,
    };

    const response = await postApiAccounts(command, options);
    if (response.status < 200 || response.status >= 300) {
      throw new Error(`Account creation failed with status ${response.status}.`);
    }

    const data: unknown = response.data;
    if (
      typeof data !== "object" ||
      data === null ||
      !("userId" in data) ||
      typeof data.userId !== "string" ||
      data.userId.length === 0
    ) {
      throw new Error("Account creation response did not include a valid user ID.");
    }

    this.userId = data.userId;
    return response;
  }

  async activateAccount(
    activationCode: string,
    options?: RequestInit,
  ): Promise<postApiAccountsActivateResponse> {
    const command: ActivateAccountCommand = {
      userId: this.userId,
      activationCode,
    };

    const response = await postApiAccountsActivate(command, options);
    if (response.status < 200 || response.status >= 300) {
      throw new Error(`Account activation failed with status ${response.status}.`);
    }

    this.isActive = true;
    return response;
  }

  async resendVerificationCode(password: string, options?: RequestInit): Promise<void> {
    if (this.verificationCodeResendCount >= MAX_VERIFICATION_CODE_RESENDS) {
      throw new Error("Activation code can only be resent 3 times.");
    }

    this.verificationCodeResendCount += 1;
    const command: ResendVerificationCodeCommand = {
      email: this.authontication.email,
      password,
    };

    const response = await postApiAccountsResendVerificationCode(command, options);
    if (response.status < 200 || response.status >= 300) {
      throw new Error(`Activation code resend failed with status ${response.status}.`);
    }
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredString(record: Record<string, unknown>, key: string): string {
  const value = record[key];
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Login response included an invalid ${key}.`);
  }
  return value;
}
