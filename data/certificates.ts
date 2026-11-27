import type { Photo } from './achievements'
export type Certificate = {
  title: string; issuer: string; date?: string; category: string; skills: string[];
  credentialId?: string; url?: string; photo?: Photo;
}
export const certificates: Certificate[] = []
