const gradePoints = {
  O: 10,
  A: 7,
  C: 4,
  F: 0
};

const credit = 3;

function getGrade(total) {
  if (total >= 90) return 'O';
  if (total >= 70) return 'A';
  if (total >= 40) return 'C';
  return 'F';
}

function getGpa(exams) {
  if (exams.length === 0) return null;

  let points = 0;

  exams.forEach(exam => {
    let total = exam.ica + exam.ese;
    let grade = getGrade(total);

    points = points + credit * gradePoints[grade];
  });

  return points / (exams.length * credit);
}

export default function Table({ students, searchId, searchSem }) {

  const student = students.find(s => s.id === searchId);

  if (!student) {
    return <h3>No student found</h3>;
  }

  const exams = student.exam.filter(e => e.sem === searchSem);

  const sgpa = getGpa(exams);
  const cgpa = getGpa(student.exam);

  return (
    <>
      <h3>Student: {student.name} ({student.program})</h3>

      <table border="1">
        <thead>
          <tr>
            <th>Subject</th>
            <th>ICA (40)</th>
            <th>ESE (60)</th>
            <th>Total</th>
            <th>Grade</th>
            <th>Credit × Grade</th>
          </tr>
        </thead>

        <tbody>
          {exams.map((exam, index) => {

            const total = exam.ica + exam.ese;
            const grade = getGrade(total);
            const cg = credit * gradePoints[grade];

            return (
              <tr key={index}>
                <td>{exam.subject}</td>
                <td>{exam.ica}</td>
                <td>{exam.ese}</td>
                <td>{total}</td>
                <td>{grade}</td>
                <td>{cg}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <p>
        SGPA: {sgpa === null ? '-' : sgpa.toFixed(2)}
      </p>

      <p>
        CGPA: {cgpa === null ? '-' : cgpa.toFixed(2)}
      </p>
    </>
  );
}