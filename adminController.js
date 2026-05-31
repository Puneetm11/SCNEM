/**
 * Alert Model — uses sql.js via initDb helpers
 */
const { getDb, run, get, all, saveDb } = require('../config/initDb');

const AlertModel = {
  create({ student_id, request_id, alert_type, message }) {
    const db = getDb();
    const result = run(db,
      `INSERT INTO alerts(student_id,request_id,alert_type,message) VALUES(?,?,?,?)`,
      [student_id, request_id, alert_type, message]);
    saveDb(db);
    return result.lastInsertRowid;
  },

  getUnread() {
    return all(getDb(),
      `SELECT al.*, s.name as student_name, s.roll_no
       FROM alerts al JOIN users s ON al.student_id=s.id
       WHERE al.is_read=0 ORDER BY al.created_at DESC`);
  },

  getAll(limit = 50) {
    return all(getDb(),
      `SELECT al.*, s.name as student_name, s.roll_no
       FROM alerts al JOIN users s ON al.student_id=s.id
       ORDER BY al.created_at DESC LIMIT ?`, [limit]);
  },

  markRead(id) {
    const db = getDb();
    run(db, 'UPDATE alerts SET is_read=1 WHERE id=?', [id]);
    saveDb(db);
  },

  markAllRead() {
    const db = getDb();
    run(db, 'UPDATE alerts SET is_read=1');
    saveDb(db);
  },

  countUnread() {
    const row = get(getDb(), 'SELECT COUNT(*) as c FROM alerts WHERE is_read=0');
    return row ? row.c : 0;
  }
};

module.exports = AlertModel;
