import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";

export default function UpdateForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { students, getRecords, updateRecord } = useStudentStore();

  const [form, setForm] = useState({
    section: "",
    roll_number: "",
    name: "",
    marks: "",
  });

  useEffect(() => {
    getRecords();
  }, [getRecords]);

  useEffect(() => {
    const student = students.find((s) => String(s.id) === String(id));
    if (student) {
      setForm({
        section: student.section,
        roll_number: student.roll_number,
        name: student.name,
        marks: student.marks,
      });
    }
  }, [students, id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await updateRecord(id, {
      ...form,
      marks: Number(form.marks),
    });
    navigate("/students");
  }

  return (
    <div className="hf bg20 fyc p2">
      <form
        onSubmit={handleSubmit}
        className="flex bg72 p3 br2"
        style={{ width: "360px" }}
      >
        <h3 style={{ color: "skyblue" }}>Update Student Record</h3>

        <label>Section</label>
        <input
          type="text"
          name="section"
          placeholder="Section"
          value={form.section}
          onChange={handleChange}
          required
        />

        <label>Roll Number</label>
        <input
          type="text"
          name="roll_number"
          placeholder="Roll Number"
          value={form.roll_number}
          onChange={handleChange}
          required
        />

        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Marks</label>
        <input
          type="number"
          name="marks"
          placeholder="Marks"
          value={form.marks}
          onChange={handleChange}
          required
        />

        <div className="fxc jsb mt2">
          <button
            type="button"
            onClick={() => navigate("/students")}
            className="bg31 btn2"
          >
            Cancel
          </button>
          <button type="submit" className="bg50 btn2">
            Update
          </button>
        </div>
      </form>
    </div>
  );
}