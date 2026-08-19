import queryExec from "../config/dbConnection.js";

export const LoginModel = async (email, role) => {
    try {

        if (role !== "worker" && role !== "houseowner") {
            throw new Error(
                "Invalid role. Expected 'worker' or 'houseowner'."
            );
        }

        const query =
            role === "worker"
                ? `SELECT * FROM workers WHERE email = ?`
                : `SELECT * FROM house_owners WHERE email = ?`;

        const result = await queryExec(query, [email]);

        return result;

    } catch (err) {
        throw err;
    }
};