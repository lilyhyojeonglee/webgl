import { Calendar, FileSignature, Wrench, Stethoscope, ClipboardList, MessageSquare } from 'lucide-react';

export interface WorkflowItem {
  id: string;
  label: string;
  description: string;
  icon: any;
  color: string;
}

export const workflows: WorkflowItem[] = [
  { id: 'schedule-tour', label: 'Schedule Tour', description: 'Automatically coordinate calendars to book property tours for prospective residents.', icon: Calendar, color: '#3b82f6' },
  { id: 'sign-lease', label: 'Sign Lease', description: 'Guide new residents through a fully digital, compliant lease signing process end-to-end.', icon: FileSignature, color: '#6366f1' },
  { id: 'maintenance', label: 'Maintenance Request', description: 'Intelligently route and track maintenance issues to the appropriate service teams.', icon: Wrench, color: '#0ea5e9' },
  { id: 'book-appointment', label: 'Book Appointment', description: 'Seamlessly schedule healthcare visits, respecting patient preferences and provider availability.', icon: Stethoscope, color: '#2dd4bf' },
  { id: 'intake-form', label: 'Complete Intake Form', description: 'Assist patients in securely filling out necessary health intake documentation prior to visits.', icon: ClipboardList, color: '#8b5cf6' },
  { id: 'message-provider', label: 'Message Provider', description: 'Facilitate clear, secure communication between residents, patients, and their dedicated providers.', icon: MessageSquare, color: '#14b8a6' },
];