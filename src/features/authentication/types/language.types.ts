export interface Language {
  id: string;

  code: string;

  name: string;

  nativeName: string;

  flag: string;

  description: string;

  isDefault?: boolean;
}