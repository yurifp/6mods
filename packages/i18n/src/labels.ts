import type { BugState, CompatLabel, Locale, Permission, Reason, Sort } from "@6mods/core";
import * as m from "./paraglide/messages.js";

export type Text = (inputs: object, options: { locale: Locale }) => string;

export const compatText: Record<CompatLabel, Text> = {
  official: m.compat_official,
  unofficial_pc: m.compat_unofficial_pc,
  console: m.compat_console,
  standalone: m.compat_standalone,
  concept: m.compat_concept,
};

export const sortText: Record<Sort, Text> = {
  new: m.sort_new,
  week: m.sort_week,
  top: m.sort_top,
  rating: m.sort_rating,
  featured: m.sort_featured,
};

export const permissionText: Record<Permission, Text> = {
  credit: m.permission_credit,
  ask: m.permission_ask,
  none: m.permission_none,
};

export const reasonText: Record<Reason, Text> = {
  incomplete: m.reason_incomplete,
  no_credit: m.reason_no_credit,
  broken_link: m.reason_broken_link,
  wrong_category: m.reason_wrong_category,
  duplicate: m.reason_duplicate,
  game_files: m.reason_game_files,
  port_or_launcher: m.reason_port_or_launcher,
  paid: m.reason_paid,
  sexual: m.reason_sexual,
  malware: m.reason_malware,
  copyright: m.reason_copyright,
  creator_request: m.reason_creator_request,
  illegal: m.reason_illegal,
  spam: m.reason_spam,
  harassment: m.reason_harassment,
  personal_data: m.reason_personal_data,
  mistake: m.reason_mistake,
  counter_notice: m.reason_counter_notice,
};

export const bugText: Record<BugState, Text> = {
  open: m.bug_open,
  fixed: m.bug_fixed,
  closed: m.bug_closed,
};

export const logText: Record<string, Text> = {
  create_draft: m.log_create_draft,
  send_file: m.log_send_file,
  send_image: m.log_send_image,
  scan_pass: m.log_scan_pass,
  scan_hold: m.log_scan_hold,
  scan_block: m.log_scan_block,
  publish_file: m.log_publish_file,
  approve_file: m.log_approve_file,
  reject_file: m.log_reject_file,
  rescan_file: m.log_rescan_file,
  remove_file: m.log_remove_file,
  submit: m.log_submit,
  publish: m.log_publish,
  withdraw: m.log_withdraw,
  approve: m.log_approve,
  reject: m.log_reject,
  take_down: m.log_take_down,
  restore: m.log_restore,
  edit: m.log_edit,
  request_edit: m.log_request_edit,
  cancel_edit: m.log_cancel_edit,
  approve_edit: m.log_approve_edit,
  reject_edit: m.log_reject_edit,
  verify_creator: m.log_verify_creator,
  dismiss_report: m.log_dismiss_report,
  approve_comment: m.log_approve_comment,
  remove_comment: m.log_remove_comment,
  restore_comment: m.log_restore_comment,
  accept_notice: m.log_accept_notice,
  reject_notice: m.log_reject_notice,
  contest: m.log_contest,
  accept_contest: m.log_accept_contest,
  reject_contest: m.log_reject_contest,
  set_role: m.log_set_role,
  set_trust: m.log_set_trust,
  ban: m.log_ban,
  remove_activity: m.log_remove_activity,
  unban: m.log_unban,
  accept_terms: m.log_accept_terms,
  delete_account: m.log_delete_account,
};
