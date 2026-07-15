// @reloop/backend — AuthService stub

import { UserRepository } from '../repositories/user.repository';

export class AuthService {
  constructor(private readonly userRepo: UserRepository) {}

  async register(_dto: unknown): Promise<unknown> {
    // TODO: validate dto, check email uniqueness, hash password, create user, create wallet, send verification email
    throw new Error('AuthService.register not yet implemented');
  }

  async login(_email: string, _password: string): Promise<unknown> {
    // TODO: find user by email, compare password, generate JWT access + refresh tokens
    throw new Error('AuthService.login not yet implemented');
  }

  async logout(_userId: string, _refreshToken: string): Promise<void> {
    // TODO: blacklist refreshToken in Redis
    throw new Error('AuthService.logout not yet implemented');
  }

  async refreshTokens(_refreshToken: string): Promise<unknown> {
    // TODO: verify refresh token, issue new access token
    throw new Error('AuthService.refreshTokens not yet implemented');
  }

  async forgotPassword(_email: string): Promise<void> {
    // TODO: generate reset token, save hash to DB, send email
    throw new Error('AuthService.forgotPassword not yet implemented');
  }

  async resetPassword(_token: string, _newPassword: string): Promise<void> {
    // TODO: validate token, hash new password, update user
    throw new Error('AuthService.resetPassword not yet implemented');
  }

  async verifyEmail(_token: string): Promise<void> {
    // TODO: validate token, set isEmailVerified: true
    throw new Error('AuthService.verifyEmail not yet implemented');
  }

  async googleSignIn(_idToken: string): Promise<unknown> {
    // TODO: verify Google ID token via Firebase Admin SDK, find or create user
    throw new Error('AuthService.googleSignIn not yet implemented');
  }
}
