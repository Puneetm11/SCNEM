/**
 * Exit Request Model — uses sql.js via initDb helpers
 */
const { getDb, run, get, all, saveDb } = require('../config/initDb');
const crypto = require('crypto');

const ExitRequestModel = {
  create({ student_id, reason, destination, exit_time, expected_return }) {
    const db = getDb();
    const exitHour = parseInt(exit_time.split(':')[0], 10);
    const is_late_exit = exitHour >= 22 ? 1 : 0;
    const qr_token = crypto.randomBytes(16).toString('hex');
    const result = run(db,
      `INSERT INTO exit_requests(student_id,reason,destination,exit_time,expected_return,is_late_exit,qr_token)
       VALUES(?,?,?,?,?,?,?)`,
      [student_id, reason, destination, exit_time, expected_return, is_late_exit, qr_token]);
    saveDb(db);
    return result.lastInsertRowid;
  },

  getByStudent(student_id) {
    return all(getDb(),
      `SELECT er.*, u.name as admin_name
       FROM exit_requests er LEFT JOIN users u ON er.approved_by=u.id
       WHERE er.student_id=? ORDER BY er.created_at DESC`, [student_id]);
  },

  getById(id) {
    return get(getDb(),
      `SELECT er.*, s.name as student_name, s.roll_no, s.department,
              s.hostel_room, s.phone, a.name as admin_name
       FROM exit_requests er
       JOIN users s ON er.student_id=s.id
       LEFT JOIN users a ON er.approved_by=a.id
       WHERE er.id=?`, [id]);
  },

  getAllPending() {
    return all(getDb(),
      `SELECT er.*, s.name as student_name, s.roll_no, s.department, s.hostel_room
       FROM exit_requests er JOIN users s ON er.student_id=s.id
       WHERE er.status='pending'
       ORDER BY er.is_late_exit DESC, er.created_at ASC`);
  },

  getAll(filter = 'all') {
    const db = getDb();
    let q = `SELECT er.*, s.name as student_name, s.roll_no, s.department, s.hostel_room
             FROM exit_requests er JOIN users s ON er.student_id=s.id`;
    const params = [];
    if (filter !== 'all') { q += ` WHERE er.status=?`; params.push(filter); }
    q += ' ORDER BY er.created_at DESC';
    return all(db, q, params);
  },

  approve(id, adminId, qr_code) {
    const db = getDb();
    run(db,
      `UPDATE exit_requests SET status='approved', approved_by=?, qr_code=?,
       updated_at=datetime('now') WHERE id=?`,
      [adminId, qr_code, id]);
    saveDb(db);
  },

  reject(id, adminId, remark) {
    const db = getDb();
    run(db,
      `UPDATE exit_requests SET status='rejected', approved_by=?, admin_remark=?,
       updated_at=datetime('now') WHERE id=?`,
      [adminId, remark, id]);
    saveDb(db);
  },

  findByQrToken(token) {
    return get(getDb(),
      `SELECT er.*, s.name as student_name, s.roll_no, s.department, s.hostel_room, s.phone
       FROM exit_requests er JOIN users s ON er.student_id=s.id
       WHERE er.qr_token=? AND er.status='approved'`, [token]);
  },

  getStats() {
    const db = getDb();
    const n = (sql) => (get(db, sql) || { c: 0 }).c;
    return {
      total:    n("SELECT COUNT(*) as c FROM exit_requests"),
      pending:  n("SELECT COUNT(*) as c FROM exit_requests WHERE status='pending'"),
      approved: n("SELECT COUNT(*) as c FROM exit_requests WHERE status='approved'"),
      rejected: n("SELECT COUNT(*) as c FROM exit_requests WHERE status='rejected'"),
      lateExits:n("SELECT COUNT(*) as c FROM exit_requests WHERE is_late_exit=1"),
      today:    n("SELECT COUNT(*) as c FROM exit_requests WHERE DATE(created_at)=DATE('now')")
    };
  }
};

module.exports = ExitRequestModel;
