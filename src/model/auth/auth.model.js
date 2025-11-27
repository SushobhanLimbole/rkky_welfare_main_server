import { runQuery } from "../../config/db.config.js";

// LOGIN — hrmsNo + mobileNo
export const loginUser = async (hrmsNo, mobileNo) => {
  const query = `
    SELECT * FROM employees 
    WHERE hrmsNo = ? AND mobileNo = ? AND role = 'admin'
  `;
  const rows = await runQuery(query, [hrmsNo, mobileNo]);
  return rows[0] || null;
};

// RESET PASSWORD — update mobileNo
export const resetPassword = async (hrmsNo, newMobileNo) => {
  const query = `
    UPDATE employees SET mobileNo = ? WHERE hrmsNo = ?
  `;
  const result = await runQuery(query, [newMobileNo, hrmsNo]);
  return result.affectedRows > 0;
};
