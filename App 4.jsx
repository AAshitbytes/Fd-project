import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Table from './component/Table.jsx';

function App() {

  const [students, setStudents] = useState([
    { name: 'Tish', id: '1', roll: '100', program: 'CS', exam: [] },
    { name: 'Tarun', id: '2', roll: '93', program: 'CS', exam: [] }
  ]);

  const [id, setId] = useState('');
  const [sem, setSem] = useState('1');
  const [subject, setSubject] = useState('');
  const [ica, setIca] = useState('');
  const [ese, setEse] = useState('');

  const navigate = useNavigate();

  function addSubject(e) {
    e.preventDefault();

    const student = students.find(s => s.id === id);

    if (!student) {
      alert('Student not found!');
      return;
    }

    const exam = {
      sem: sem,
      subject: subject,
      ica: Number(ica),
      ese: Number(ese)
    };

    const updatedStudents = students.map(s => {
      if (s.id === id) {
        return { ...s, exam: [...s.exam, exam] };
      }
      return s;
    });

    setStudents(updatedStudents);

    setSubject('');
    setIca('');
    setEse('');

  }

  return (
    <Routes>

      <Route path="/" element={
        <div>
          <h1>Enter Details</h1>

          <p>
            Student ID:
            <input
              value={id}
              onChange={e => setId(e.target.value)}
            />
          </p>

          <button onClick={() => navigate('/marks')}>
            View Marks
          </button>

          <h3>Add Subject</h3>

          <form onSubmit={addSubject}>

            <p>
              Subject:
              <input
                value={subject}
                onChange={e => setSubject(e.target.value)}
                required
              />
            </p>

            <p>
              Semester:
              <select
                value={sem}
                onChange={e => setSem(e.target.value)}
              >
                <option value="1">1</option>
                <option value="2">2</option>
              </select>
            </p>

            <p>
              ICA:
              <input
                type="number"
                min="0"
                max="40"
                value={ica}
                onChange={e => setIca(e.target.value)}
                required
              />
            </p>

            <p>
              ESE:
              <input
                type="number"
                min="0"
                max="60"
                value={ese}
                onChange={e => setEse(e.target.value)}
                required
              />
            </p>

            <button type="submit">
              Add Subject
            </button>

          </form>
        </div>
      } />

      <Route path="/marks" element={
        <div>

          <h1>Check Marks</h1>

          <p>
            Student ID:
            <input
              value={id}
              onChange={e => setId(e.target.value)}
            />
          </p>

          <p>
            Semester:
            <select
              value={sem}
              onChange={e => setSem(e.target.value)}
            >
              <option value="1">1</option>
              <option value="2">2</option>
            </select>
          </p>

          <Table
            students={students}
            searchId={id}
            searchSem={sem}
          />

          <button onClick={() => navigate('/')}>
            Back
          </button>

        </div>
      } />

    </Routes>
  );
}

export default App;