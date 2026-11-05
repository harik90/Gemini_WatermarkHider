/**
 * Centralized Application Constants & Configuration
 * Ensures consistency across client-side components and local daemon integrations.
 */

export const API_BASE = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/+$/, '');
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const DEFAULT_AUTHOR = 'Ghost';
export const DEFAULT_INPUT_PLACEHOLDER = 'John Doe';

export const FILE_STATUS = {
  QUEUED: 'queued',
  PROCESSING: 'processing',
  DONE: 'done',
  REVIEW: 'review',
  FAILED: 'failed',
};

export const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
export const ACCEPTED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime'];
