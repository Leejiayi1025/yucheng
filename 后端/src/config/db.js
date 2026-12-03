require('dotenv').config();
const mysql = require('mysql2/promise');
const { getConnectionOptions } = require('./db-options');

const pool = mysql.createPool({
  ...getConnectionOptions(),
  waitForConnections: true,
  connectionLimit: 10,
  // 关键：DATE/TIME 直接返回字符串，否则 mysql2 会解析成 Date 对象，
  // String(r.date) 会变成英文长格式，前端拿到就废了
  dateStrings: true
});

module.exports = pool;
