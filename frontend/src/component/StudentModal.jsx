import { useEffect, useState } from "react";
import axios from "axios";
import { Modal } from "react-bootstrap";

function StudentModal() {

  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [show, setShow] = useState(false);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const fetchStudents = () => {
    axios
      .get("http://127.0.0.1:8000/students/")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((error) => {
        console.log("Fetch Error:", error.response?.data || error.message);
      });
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    if (editStudent) {
      setName(editStudent.name);
      setAge(editStudent.age);
      setDepartment(editStudent.department);
      setPhoneNumber(editStudent.phone_number);
      setShow(true);
    }
  }, [editStudent]);

  const handleClose = () => {
    setShow(false);
    resetForm();
  };

  const resetForm = () => {
    setName("");
    setAge("");
    setDepartment("");
    setPhoneNumber("");
    setEditStudent(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const studentData = {
      name: name,
      age: Number(age),
      department: department,
      phone_number: phoneNumber,
    };

    if (editStudent) {
      axios
        .put(
          `http://127.0.0.1:8000/students/${editStudent.id}/`,
          studentData
        )
        .then(() => {
          fetchStudents();
          handleClose();
        })
        .catch((error) => {
          console.log("Update Error:", error.response?.data || error.message);
        });
    } else {
      axios
        .post("http://127.0.0.1:8000/students/", studentData)
        .then(() => {
          fetchStudents();
          handleClose();
        })
        .catch((error) => {
          console.log("Add Error:", error.response?.data || error.message);
        });
    }
  };

  const handleDelete = (id) => {
    alert('This will be removed')
    axios
        .delete(`http://127.0.0.1:8000/students/${id}/`)
        .then(() => {

            fetchStudents();

            setShow(false);

            toast.success("Student removed successfully");

        });

};

  return (
    <div className="container">

      <h3 className="">Student List</h3>

      <div className="text-end mb-3">
        <button
          className="btn btn-primary"
          onClick={() => setShow(true)}
        >
          Add Student
        </button>
      </div>
<table className="table table-bordered table-hover shadow"> <thead>
          <tr className="text-center table-dark">
            <th>Name</th>
            <th>Age</th>
            <th>Phone Number</th>
            <th>Department</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.phone_number}</td>
                <td>{student.department}</td>

                <td>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => setEditStudent(student)}
                  >
                    Edit
                  </button>
                </td>

                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center text-muted">
                No students available
              </td>
            </tr>
          )}
        </tbody>
      </table>


      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editStudent ? "Update Student" : "Add Student"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="number"
              className="form-control mb-2"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
            />

            <input
              type="text"
              className="form-control mb-2"
              placeholder="Phone Number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            />

            <button type="submit" className="btn btn-primary w-100">
              {editStudent ? "Update" : "Add"}
            </button>

          </form>
        </Modal.Body>
      </Modal>

    </div>
  );
}

export default StudentModal;