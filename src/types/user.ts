export type AppearanceMode = 'light' | 'dark' | 'system';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface UserPreferences {
  defaultLanguage: string;
  defaultTone: string;
  appearance: AppearanceMode;
}

export interface UserSettings {
  profile: UserProfile;
  preferences: UserPreferences;
}
