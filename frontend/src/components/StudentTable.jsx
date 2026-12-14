import React, { useState, useEffect } from 'react';
import axios from 'axios';

import { Pencil, Trash2, Search, X } from 'lucide-react';

function StudentTable({ onEdit, onDelete }) {

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // SEARCH STATE
    const [searchTerm, setSearchTerm] = useState('');


    // FETCH STUDENTS

    const fetchStudents = async () => {

        try {

            setLoading(true);

            const response = await axios.get(
                'http://localhost:5000/api/students'
            );

            setStudents(response.data.data || []);

            setError('');

        } catch (err) {

            console.error('Fetch error:', err);

            setError('Unable to load student records.');

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchStudents();

    }, []);


    // SEARCH FILTER

    const filteredStudents = students.filter((student) => {

        const search = searchTerm.toLowerCase().trim();

        return (

            (student.name || '')
                .toLowerCase()
                .includes(search)

            ||

            (student.email || '')
                .toLowerCase()
                .includes(search)

        );

    });


    // LOADING

    if (loading) {

        return <p>Loading student records...</p>;

    }


    // ERROR

    if (error) {

        return <p>{error}</p>;

    }


    return (

        <div className="table-container">


            {/* TABLE HEADER */}

            <div className="table-header">

                <h3>Student Records</h3>

                <span>
                    {filteredStudents.length} Students
                </span>

            </div>


            {/* SEARCH BAR */}

            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: '#ffffff',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    marginBottom: '20px',
                    maxWidth: '400px'
                }}
            >

                <Search size={20} color="#777" />

                <input
                    type="text"
                    placeholder="Search by student name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        border: 'none',
                        outline: 'none',
                        width: '100%',
                        fontSize: '14px',
                        background: 'transparent'
                    }}
                />

                {searchTerm && (

                    <button
                        type="button"
                        onClick={() => setSearchTerm('')}
                        title="Clear Search"
                        style={{
                            border: 'none',
                            background: 'transparent',
                            cursor: 'pointer',
                            display: 'flex'
                        }}
                    >

                        <X size={18} />

                    </button>

                )}

            </div>


            {/* STUDENT TABLE */}

            <table>

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Department</th>
                        <th>Year</th>
                        <th>Actions</th>

                    </tr>

                </thead>


                <tbody>

                    {filteredStudents.length > 0 ? (

                        filteredStudents.map((student) => (

                            <tr key={student.id}>

                                <td>#{student.id}</td>

                                <td>{student.name}</td>

                                <td>{student.email}</td>

                                <td>{student.phone}</td>

                                <td>{student.department}</td>

                                <td>{student.year}</td>


                                <td>

                                    {/* EDIT BUTTON */}

                                    <button
                                        className="edit-btn"
                                        onClick={() => onEdit(student)}
                                        title="Edit Student"
                                    >

                                        <Pencil size={16} />

                                    </button>


                                    {/* DELETE BUTTON */}

                                    <button
                                        className="delete-btn"
                                        onClick={() => onDelete(student.id)}
                                        title="Delete Student"
                                    >

                                        <Trash2 size={16} />

                                    </button>

                                </td>

                            </tr>

                        ))

                    ) : (

                        <tr>

                            <td colSpan="7" style={{ textAlign: 'center' }}>

                                {searchTerm
                                    ? 'No matching students found.'
                                    : 'No students available.'
                                }

                            </td>

                        </tr>

                    )}

                </tbody>

            </table>


        </div>

    );

}

export default StudentTable;