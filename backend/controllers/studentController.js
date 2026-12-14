const db = require('../config/db');

// 1. GET ALL STUDENTS
exports.getAllStudents = async (req, res) => {
    try {
        const [students] = await db.query(
            'SELECT * FROM students ORDER BY id DESC'
        );

        res.status(200).json({
            success: true,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. GET STUDENT BY ID
exports.getStudentById = async (req, res) => {
    try {
        const [students] = await db.query(
            'SELECT * FROM students WHERE id = ?',
            [req.params.id]
        );

        if (students.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            data: students[0]
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. ADD NEW STUDENT
exports.createStudent = async (req, res) => {
    try {
        const { name, email, phone, department, year } = req.body;

        if (!name || !email || !department || !year) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        const [result] = await db.query(
            `INSERT INTO students
            (name, email, phone, department, year)
            VALUES (?, ?, ?, ?, ?)`,
            [name, email, phone || null, department, year]
        );

        res.status(201).json({
            success: true,
            message: 'Student added successfully',
            studentId: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. UPDATE STUDENT
exports.updateStudent = async (req, res) => {
    try {
        const { name, email, phone, department, year } = req.body;

        if (!name || !email || !department || !year) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        const [result] = await db.query(
            `UPDATE students
            SET name = ?, email = ?, phone = ?,
            department = ?, year = ?
            WHERE id = ?`,
            [name, email, phone || null, department, year, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student updated successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 5. DELETE STUDENT
exports.deleteStudent = async (req, res) => {
    try {
        const [result] = await db.query(
            'DELETE FROM students WHERE id = ?',
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 6. SEARCH STUDENTS
exports.searchStudents = async (req, res) => {
    try {
        const search = `%${req.query.q || ''}%`;

        const [students] = await db.query(
            `SELECT * FROM students
            WHERE name LIKE ?
            OR email LIKE ?
            OR department LIKE ?`,
            [search, search, search]
        );

        res.status(200).json({
            success: true,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};