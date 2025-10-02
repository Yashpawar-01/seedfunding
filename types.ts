import React from 'react';

export interface DocumentComponent {
  id: string;
  name: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  file?: File; // Optional: for user-uploaded templates
  components?: DocumentComponent[];
  taggedContent?: UserTaggedContent; // Store the tagged content for editing
}

export type UserTaggedContent = Map<string, string>;

export enum AppState {
  UPLOAD,
  TAGGING_USER_DOC,
  SELECT_TEMPLATE,
  DEFINING_TEMPLATE_COMPONENTS, // Used for both creating and editing templates
  PROCESSING,
  PREVIEW,
}
