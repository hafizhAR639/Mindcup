import React from 'react';
import '../styles/TopicSelection.css';

export default function TopicSelection({ onSelectTopic, psychologists }) {
  const topics = [
    { id: 'Burnout', label: '🔥 Burnout', color: '#D66853' },
    { id: 'Relationship', label: '💕 Relationship', color: '#D66853' },
    { id: 'Quarter-life', label: '🎯 Quarter-life', color: '#D66853' },
    { id: 'Anxiety', label: '🌊 Anxiety', color: '#D66853' },
  ];

  return (
    <div className="topic-selection-container fade-in">
      <h2>What's on your mind?</h2>
      <p className="subtitle">Select a topic that resonates with you</p>

      <div className="topics-grid">
        {topics.map((topic) => (
          <button
            key={topic.id}
            className="topic-chip"
            onClick={() => onSelectTopic(topic.id)}
          >
            {topic.label}
          </button>
        ))}
      </div>
    </div>
  );
}
