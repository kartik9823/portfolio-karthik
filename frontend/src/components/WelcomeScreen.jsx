import { SparklesIcon } from './Icons'
import SuggestedQuestions from './SuggestedQuestions'

export default function WelcomeScreen({ onSelectQuestion }) {
  return (
    <div className="welcome-screen">
      <div className="welcome-hero">
        <div className="ai-badge ai-badge--lg" aria-hidden="true">
          <SparklesIcon size={20} />
        </div>
        <h1 className="welcome-title">Hello, I&apos;m Kartik&apos;s AI Assistant.</h1>
        <p className="welcome-description">
          I&apos;m here to help you learn about Kartik Kumar Mishra, his professional
          background, technical skills, projects and achievements. What would you like to
          know about him?
        </p>
      </div>

      <SuggestedQuestions onSelectQuestion={onSelectQuestion} />
    </div>
  )
}
