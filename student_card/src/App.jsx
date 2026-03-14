import { useState, useEffect } from 'react';
import './index.css';
import StudentCard from './components/StudentCard';

function App() {
  const [student, setStudent] = useState({
    name: 'jb lobrico',
    section: '',
    hobbies: []
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudent({
        name: 'jb lobrico',
        section: 'BSIT-32E2 (Information Technology)',
        hobbies: ['Programming', 'Web Development', 'Gaming', 'Reading']
      });
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-container">
      {isLoading ? (
        <div className="loader">Loading ID Card...</div>
      ) : (
        <StudentCard student={student} />
      )}
    </div>
  );
}

export default App;
