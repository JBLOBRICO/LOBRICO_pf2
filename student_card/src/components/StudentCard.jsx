import { useState } from 'react';

function StudentCard({ student }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="card-scene">
      <div
        className={`student-card-inner ${isFlipped ? 'is-flipped' : ''}`}
        onClick={handleCardClick}
      >
        {/* Front of the card */}
        <div className="card-face card-front">
          <div className="card-header">
            <div className="profile-pic">
              {student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </div>
            <h2>{student.name}</h2>
            <span className="section-badge">{student.section}</span>
          </div>

          <div className="card-body">
            <h3>Hobbies &amp; Interests</h3>
            <ul className="hobbies-list">
              {student.hobbies.map((hobby, index) => (
                <li key={index} className="hobby-item">
                  {hobby}
                </li>
              ))}
            </ul>
          </div>

          <div className="card-footer">
            <button
              className="contact-btn"
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(true);
              }}
            >
              View Details
            </button>
          </div>
        </div>

        {/* Back of the card */}
        <div className="card-face card-back">
          <div className="card-back-content">
            <div className="qr-code">
              <div className="qr-placeholder"></div>
            </div>
            <h3>Student Information</h3>
            <div className="info-group">
              <p><strong>Name:</strong> {student.name}</p>
              <p><strong>Section:</strong> {student.section}</p>
              <p><strong>ID Number:</strong> 2903-23</p>
              <p><strong>Status:</strong> <span style={{ color: '#4ade80' }}>Active</span></p>
            </div>
            <button
              className="contact-btn back-btn"
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(false);
              }}
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentCard;
