/** Custom brand colors for a workspace. */
export type CustomTheme = {
  accent: string;
  accentText: string;
};

/** The workspace details that are visible on public shares. */
export type PublicTeam = {
  avatarUrl: string;
  name: string;
  customTheme: Partial<CustomTheme>;
  tocPosition: TOCPosition;
};

/** Positions of the table of contents relative to the document. */
export enum TOCPosition {
  Left = "left",
  Right = "right",
}

/** Who can see user email addresses. */
export enum EmailDisplay {
  None = "none",
  Members = "members",
  Everyone = "everyone",
}

/** Who can comment on documents. */
export enum CommentingAccess {
  /** No one can comment. */
  None = "none",
  /** Only members can comment. */
  Members = "members",
  /** Members and guests can comment. */
  Everyone = "everyone",
}

/** Which groups non-admin users can mention and list. */
export enum GroupMentionAccess {
  /** All workspace groups. */
  All = "all",
  /** Only groups the user belongs to. */
  Member = "member",
  /** No groups. */
  None = "none",
}

/** Workspace-level preferences. */
export enum TeamPreference {
  /** Whether documents have a separate edit mode instead of always editing. */
  SeamlessEdit = "seamlessEdit",
  /** Whether to use team logo across the app for branding. */
  PublicBranding = "publicBranding",
  /** Whether viewers should see download options. */
  ViewersCanExport = "viewersCanExport",
  /** Whether members can invite new users. */
  MembersCanInvite = "membersCanInvite",
  /** Whether members can create API keys. */
  MembersCanCreateApiKey = "membersCanCreateApiKey",
  /** Whether members can delete their user account. */
  MembersCanDeleteAccount = "membersCanDeleteAccount",
  /** Whether non-admin users can access the Users settings page. */
  MembersCanViewUsers = "membersCanViewUsers",
  /** Whether non-admin users can access the Groups settings page. */
  MembersCanViewGroups = "membersCanViewGroups",
  /** Whether non-admin users can @mention users. */
  MembersCanMentionUsers = "membersCanMentionUsers",
  /** Which groups non-admin users can @mention. */
  MembersGroupMention = "membersGroupMention",
  /** Whether non-admin users can @mention collections. */
  MembersCanMentionCollections = "membersCanMentionCollections",
  /** Whether notification emails include document and comment content. */
  PreviewsInEmails = "previewsInEmails",
  /** Who can comment on documents. */
  Commenting = "commenting",
  /** The custom theme for the team. */
  CustomTheme = "customTheme",
  /** Side to display the document's table of contents in relation to the main content. */
  TocPosition = "tocPosition",
  /** Whether to prevent shared documents from being embedded in iframes on external websites. */
  PreventDocumentEmbedding = "preventDocumentEmbedding",
  /** Who can see user email addresses. */
  EmailDisplay = "emailDisplay",
  /** Whether external MCP clients can connect to the workspace. */
  MCP = "mcp",
  /** List of disabled embed provider titles. */
  DisabledEmbeds = "disabledEmbeds",
  /** Whether users can create documents in a personal collection. */
  PersonalDocs = "personalDocs",
  /** The number of days until new public share links expire, 0 for no expiry. */
  DefaultShareExpiryDays = "defaultShareExpiryDays",
  /** The number of days until users must sign in again. */
  SessionLengthDays = "sessionLengthDays",
}

/** Workspace preference values, keyed by preference. */
export type TeamPreferences = {
  [TeamPreference.SeamlessEdit]?: boolean;
  [TeamPreference.PublicBranding]?: boolean;
  [TeamPreference.ViewersCanExport]?: boolean;
  [TeamPreference.MembersCanInvite]?: boolean;
  [TeamPreference.MembersCanCreateApiKey]?: boolean;
  [TeamPreference.MembersCanDeleteAccount]?: boolean;
  [TeamPreference.MembersCanViewUsers]?: boolean;
  [TeamPreference.MembersCanViewGroups]?: boolean;
  [TeamPreference.MembersCanMentionUsers]?: boolean;
  [TeamPreference.MembersGroupMention]?: GroupMentionAccess;
  [TeamPreference.MembersCanMentionCollections]?: boolean;
  [TeamPreference.PreviewsInEmails]?: boolean;
  [TeamPreference.Commenting]?: CommentingAccess;
  [TeamPreference.CustomTheme]?: Partial<CustomTheme>;
  [TeamPreference.TocPosition]?: TOCPosition;
  [TeamPreference.PreventDocumentEmbedding]?: boolean;
  [TeamPreference.EmailDisplay]?: EmailDisplay;
  [TeamPreference.MCP]?: boolean;
  [TeamPreference.DisabledEmbeds]?: string[];
  [TeamPreference.PersonalDocs]?: boolean;
  [TeamPreference.DefaultShareExpiryDays]?: number;
  [TeamPreference.SessionLengthDays]?: number;
};
