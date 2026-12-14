import React, { useState, useEffect } from 'react';
import axios from 'axios';

import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StudentTable from '../components/StudentTable';
import StudentForm from '../components/StudentForm';

import {
    Users,
    GraduationCap,
    BookOpen,
    UserCheck,
    Plus
} from 'lucide-react';


function Dashboard() {

    const [showForm, setShowForm] = useState(false);

    const [editingStudent, setEditingStudent] = useState(null);

    const [refreshKey, setRefreshKey] = useState(0);

    const [students, setStudents] = useState([]);

    const [statsLoading, setStatsLoading] = useState(true);


    // FETCH STUDENTS FOR DASHBOARD STATISTICS

    useEffect(() => {

        const fetchStatistics = async () => {

            try {

                setStatsLoading(true);

                const response = await axios.get(
                    'http://localhost:5000/api/students'
                );

                setStudents(response.data.data || []);

            } catch (error) {

                console.error(
                    'Statistics error:',
                    error.response?.data || error.message
                );

            } finally {

                setStatsLoading(false);

            }

        };

        fetchStatistics();

    }, [refreshKey]);


    // CALCULATE DYNAMIC STATISTICS

    const totalStudents = students.length;

    const totalDepartments = new Set(
        students
            .map(student => student.department?.trim().toLowerCase())
            .filter(Boolean)
    ).size;

    const totalAcademicYears = new Set(
        students
            .map(student => String(student.year || '').trim())
            .filter(Boolean)
    ).size;

    const studentsWithEmail = students.filter(
        student => student.email?.trim()
    ).length;


    // DASHBOARD STATISTICS

    const stats = [

        {
            title: 'Total Students',
            value: totalStudents,
            icon: <Users size={28} />
        },

        {
            title: 'Departments',
            value: totalDepartments,
            icon: <BookOpen size={28} />
        },

        {
            title: 'Academic Years',
            value: totalAcademicYears,
            icon: <GraduationCap size={28} />
        },

        {
            title: 'Students with Email',
            value: studentsWithEmail,
            icon: <UserCheck size={28} />
        }

    ];


    // ADD STUDENT

    const handleAddStudent = async (student) => {

        try {

            await axios.post(
                'http://localhost:5000/api/students',
                student
            );

            alert('Student added successfully!');

            setShowForm(false);

            setRefreshKey(prev => prev + 1);

        } catch (error) {

            console.error(
                'Add error:',
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                'Failed to add student.'
            );

            throw error;

        }

    };


    // UPDATE STUDENT

    const handleUpdateStudent = async (student) => {

        try {

            await axios.put(
                `http://localhost:5000/api/students/${editingStudent.id}`,
                student
            );

            alert('Student updated successfully!');

            setEditingStudent(null);

            setRefreshKey(prev => prev + 1);

        } catch (error) {

            console.error(
                'Update error:',
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                'Failed to update student.'
            );

            throw error;

        }

    };


    // DELETE STUDENT

    const handleDeleteStudent = async (studentId) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to permanently delete this student?'
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await axios.delete(
                `http://localhost:5000/api/students/${studentId}`
            );

            alert('Student deleted successfully!');

            if (editingStudent?.id === studentId) {

                setEditingStudent(null);

            }

            setRefreshKey(prev => prev + 1);

        } catch (error) {

            console.error(
                'Delete error:',
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                'Failed to delete student.'
            );

        }

    };


    // CLOSE FORM

    const handleCloseForm = () => {

        setShowForm(false);

        setEditingStudent(null);

    };


    return (

        <div className="dashboard-layout">

            <Sidebar />

            <main className="main-content">

                <Navbar />

                <div className="dashboard-content">


                    {/* WELCOME SECTION */}

                    <div className="welcome-section">

                        <div>

                            <h1>Student Overview</h1>

                            <p>
                                Manage your students and academic records.
                            </p>

                        </div>


                        <button
                            className="add-student-btn"
                            onClick={() => {

                                setEditingStudent(null);

                                setShowForm(true);

                            }}
                        >

                            <Plus size={20} />

                            Add Student

                        </button>

                    </div>


                    {/* DYNAMIC STATISTICS */}

                    <div className="stats-grid">

                        {stats.map((stat, index) => (

                            <div className="stat-card" key={index}>

                                <div className="stat-icon">

                                    {stat.icon}

                                </div>

                                <div>

                                    <p>{stat.title}</p>

                                    <h2>

                                        {statsLoading
                                            ? '...'
                                            : stat.value
                                        }

                                    </h2>

                                </div>

                            </div>

                        ))}

                    </div>


                    {/* ADD / EDIT FORM */}

                    {(showForm || editingStudent) && (

                        <StudentForm

                            onClose={handleCloseForm}

                            onSubmit={
                                editingStudent
                                    ? handleUpdateStudent
                                    : handleAddStudent
                            }

                            initialData={editingStudent}

                            isEditing={Boolean(editingStudent)}

                        />

                    )}


                    {/* STUDENT TABLE */}

                    <StudentTable

                        key={refreshKey}

                        onEdit={(student) => {

                            setShowForm(false);

                            setEditingStudent(student);

                        }}

                        onDelete={handleDeleteStudent}

                    />


                </div>

            </main>

        </div>

    );

}

export default Dashboard;