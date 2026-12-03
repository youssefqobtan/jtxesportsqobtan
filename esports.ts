export type Language = 'ar' | 'en';

export type DeviceType = 'Android' | 'iPhone' | 'PC';
export type FpsOption = '60' | '90' | '120';
export type ApplicationType = 'SOLO' | 'ROSTER';
export type PositionKey = 'IGL' | 'FRAGGER' | 'FREE MAN' | 'SUPPORTER';
export type EvaluationMethod = 'in_game_trial' | 'gameplay_video';
export type ApplicationStatus = 'pending' | 'accepted' | 'rejected';

export interface PublicConfig {
  recruitmentOpen: boolean;
  closedMessageAr: string;
  closedMessageEn: string;
  whatsappGroupUrl: string;
  whatsappGroupEnabled: boolean;
  leaderContactUrl: string;
  leaderContactEnabled: boolean;
  coLeaderContactUrl: string;
  coLeaderContactEnabled: boolean;
  stats: {
    totalApplications: number;
    acceptedCount: number;
  };
  updatedAt: string;
}

export interface AdminSettings {
  recruitmentOpen: boolean;
  closedMessageAr: string;
  closedMessageEn: string;
  whatsappGroupUrl: string;
  whatsappGroupEnabled: boolean;
  leaderContactUrl: string;
  leaderContactEnabled: boolean;
  coLeaderContactUrl: string;
  coLeaderContactEnabled: boolean;
  updatedAt: string;
}

export interface ApplicationRecord {
  id: string;
  type: ApplicationType;
  ign: string;
  age: number;
  deviceType: DeviceType;
  fps: FpsOption;
  deviceModel: string;
  position: PositionKey;
  gameId: string;
  evaluationMethod: EvaluationMethod;
  contactNumber: string;
  notes: string;
  requirementsConfirmed: boolean;
  status: ApplicationStatus;
  createdAt: string;
}

export interface AdminAuthStatus {
  needsClaim: boolean;
  envConfigured: boolean;
  authenticated: boolean;
  owner: string;
  coLeader: string;
}
