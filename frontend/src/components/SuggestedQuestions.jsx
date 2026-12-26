import {
  BriefcaseIcon,
  CodeIcon,
  GraduationCapIcon,
  ProjectsIcon,
} from './Icons'

const SUGGESTED_QUESTIONS = [
  {
    id: 'background',
    text: "Tell me about Kartik's professional background.",
    Icon: BriefcaseIcon,
  },
  {
    id: 'skills',
    text: 'What are his technical skills?',
    Icon: CodeIcon,
  },
  {
    id: 'projects',
    text: 'What projects has he built?',
    Icon: ProjectsIcon,
  },
  {
    id: 'internship',
    text: 'Tell me about his internship experience.',
    Icon: GraduationCapIcon,
  },
]

export default function SuggestedQuestions({ onSelectQuestion }) {
  return (
    <div className="suggested-grid" role="list" aria-label="Suggested questions">
      {SUGGESTED_QUESTIONS.map(({ id, text, Icon }) => (
        <button
          key={id}
          type="button"
          className="suggestion-card"
          onClick={() => onSelectQuestion(text)}
        >
          <span className="suggestion-icon">
            <Icon size={17} />
          </span>
          <span className="suggestion-text">{text}</span>
        </button>
      ))}
    </div>
  )
}
