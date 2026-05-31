/**
 * User Model — uses sql.js via initDb helpers
 */
const { getDb, run, get, all, saveDb } = require('../config/initDb');
const bcrypt = require('bcryptjs');

const UserModel = {
  findByEmail(email) {
    return get(getDb(), 'SELECT * FROM users WHERE email=? AND is_active=1', [email]);
  },
  findById(id) {
    return get(getDb(), 'SELECT * FROM users WHERE id=?', [id]);
  },
  findByRollNo(rollNo) {
    return get(getDb(), 'SELECT * FROM users WHERE roll_no=?', [rollNo]);
  },
  getAllStudents() {
    return all(getDb(),
      "SELECT id,name,email,roll_no,department,year,hostel_room,phone,created_at FROM users WHERE role='student' AND is_active=1 ORDER BY name");
  },
  createStudent({ name, email, password, roll_no, department, year, hostel_room, phone }) {
    const db = getDb();
    const hash = bcrypt.hashSync(password, 10);
    const result = run(db,
      `INSERT INTO users(name,email,password,role,roll_no,department,year,hostel_room,phone)
       VALUES(?,?,?,'student',?,?,?,?,?)`,
      [name, email.toLowerCase(), hash, roll_no, department, year, hostel_room, phone]);
    saveDb(db);
    return result.lastInsertRowid;
  },
  verifyPassword(plain, hashed) {
    return bcrypt.compareSync(plain, hashed);
  }
};

module.exports = UserModel;
