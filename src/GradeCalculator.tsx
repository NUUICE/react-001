import { useState, useMemo } from "react";
import "./GradeCalculator.css";

type Grade = "A" | "B+" | "B" | "C+" | "C" | "D+" | "D" | "F" | "W";

type Course = {
  id: string;
  name: string;
  grade: Grade;
};

const gradePoint: Record<Exclude<Grade, "W">, number> = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
};

export default function GradeCalculator() {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState<Grade>("A");
  const [courses, setCourses] = useState<Course[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);

  const addCourse = () => {
    if (!name.trim()) return;
    setCourses(prev => [...prev, { id: crypto.randomUUID(), name, grade }]);
    setName("");
    setGrade("A");
    setGpa(null);
  };

  const removeCourse = (id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
    setGpa(null);
  };

  const calcGPA = () => {
    const countable = courses.filter(c => c.grade !== "W");
    if (countable.length === 0) {
      setGpa(0);
      return;
    }
    const sum = countable.reduce((acc, c) => acc + gradePoint[c.grade], 0);
    setGpa(Number((sum / countable.length).toFixed(2)));
  };

  const { countableCount, withdrawnCount } = useMemo(() => {
    return {
      countableCount: courses.filter(c => c.grade !== "W").length,
      withdrawnCount: courses.filter(c => c.grade === "W").length,
    };
  }, [courses]);

  return (
    <div className="container">
      <h2>ตัวบันทึกรายวิชา + คำนวณ GPA</h2>

      <div className="input-row">
        <input
          type="text"
          value={name}
          placeholder="รายชื่อวิชา"
          onChange={e => setName(e.target.value)}
        />
        <select value={grade} onChange={e => setGrade(e.target.value as Grade)}>
          {["A", "B+", "B", "C+", "C", "D+", "D", "F", "W"].map(g => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <button onClick={addCourse} disabled={!name.trim()}>
          เพิ่ม
        </button>
      </div>

      <ul className="course-list">
        {courses.map(c => (
          <li key={c.id} className="course-item">
            <span>{c.name}</span>
            <span className={`grade ${c.grade === "F" ? "f" : ""}`}>
              {c.grade}
            </span>
            <button onClick={() => removeCourse(c.id)}>ลบ</button>
          </li>
        ))}
      </ul>

      <div className="summary">
        รวม {courses.length} วิชา | นับคำนวณ {countableCount}
        {withdrawnCount > 0 && ` | W ${withdrawnCount}`}
      </div>

      <div className="actions">
        <button onClick={calcGPA} disabled={courses.length === 0}>
          คำนวณ GPA
        </button>
        {gpa !== null && <div className="gpa">GPA: {gpa}</div>}
      </div>
    </div>
  );
}
