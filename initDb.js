/**
 * Exit Log Model — uses sql.js via initDb helpers
 */
const { getDb, run, get, all, saveDb } = require('../config/initDb');

const ExitLogModel = {
  logScan({ request_id, student_id, scanned_by, scan_type, gate_number, notes }) {
    const db = getDb();
    const result = run(db,
      `INSERT INTO exit_logs(request_id,student_id,scanned_by,scan_type,gate_number,notes)
       VALUES(?,?,?,?,?,?)`,
      [request_id, student_id, scanned_by || null, scan_type,
       gate_number || 'MAIN GATE', notes || null]);
    saveDb(db);
    return result.lastInsertRowid;
  },

  getByStudent(student_id) {
    return all(getDb(),
      `SELECT el.*, er.destination, er.reason
       FROM exit_logs el JOIN exit_requests er ON el.request_id=er.id
       WHERE el.student_id=? ORDER BY el.scan_time DESC`, [student_id]);
  },

  getAll(limit = 100) {
    return all(getDb(),
      `SELECT el.*, s.name as student_name, s.roll_no, er.destination
       FROM exit_logs el
       JOIN users s ON el.student_id=s.id
       JOIN exit_requests er ON el.request_id=er.id
       ORDER BY el.scan_time DESC LIMIT ?`, [limit]);
  },

  isStudentOutside(student_id, request_id) {
    const row = get(getDb(),
      `SELECT scan_type FROM exit_logs
       WHERE student_id=? AND request_id=?
       ORDER BY scan_time DESC LIMIT 1`, [student_id, request_id]);
    return row && row.scan_type === 'exit';
  },

  getByRequest(request_id) {
    return all(getDb(),
      `SELECT * FROM exit_logs WHERE request_id=? ORDER BY scan_time ASC`,
      [request_id]);
  }
};

module.exports = ExitLogModel;
