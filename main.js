/**
 * Phase 3: Implementation — Alert Service
 * MVC Layer: Service
 * Business logic for generating system alerts
 */

const AlertModel = require('../models/alertModel');

const AlertService = {

  /**
   * Trigger a late exit alert (exit time > 10 PM)
   */
  triggerLateExitAlert(student_id, request_id, exitTime) {
    return AlertModel.create({
      student_id,
      request_id,
      alert_type: 'LATE_EXIT',
      message: `⚠️ Late exit approved for request #${request_id}. Scheduled exit at ${exitTime} (after 10:00 PM). Warden notified.`
    });
  },

  /**
   * Trigger overdue return alert
   */
  triggerOverdueAlert(student_id, request_id, expectedReturn) {
    return AlertModel.create({
      student_id,
      request_id,
      alert_type: 'OVERDUE_RETURN',
      message: `🚨 Student has NOT returned by expected time: ${expectedReturn} for request #${request_id}.`
    });
  },

  /**
   * Trigger new request alert for admin
   */
  triggerNewRequestAlert(student_id, request_id, studentName) {
    return AlertModel.create({
      student_id,
      request_id,
      alert_type: 'NEW_REQUEST',
      message: `📋 New exit request #${request_id} submitted by ${studentName}. Awaiting approval.`
    });
  },

  /**
   * Trigger successful exit log
   */
  triggerExitScanned(student_id, request_id) {
    return AlertModel.create({
      student_id,
      request_id,
      alert_type: 'EXIT_SCANNED',
      message: `✅ Student exited campus. Request #${request_id} QR scanned at gate.`
    });
  },

  /**
   * Trigger successful return log
   */
  triggerEntryScanned(student_id, request_id) {
    return AlertModel.create({
      student_id,
      request_id,
      alert_type: 'ENTRY_SCANNED',
      message: `🏠 Student returned to campus. Request #${request_id} entry logged.`
    });
  }
};

module.exports = AlertService;
