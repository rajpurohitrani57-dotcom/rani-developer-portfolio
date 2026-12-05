
import React, { useState, useRef, useEffect } from "react";
import {
  Mic,
  MicOff,
  X,
  Volume2,
  Square,
  AudioLines,
  Sparkles
} from "lucide-react";
import "./VoiceAssistant.css";

const portfolioAnswers = [
  {
    keywords: ["about", "introduce", "who are you", "tell me about rani"],
    answer:
      "Rani Rajpurohit is a Computer Science and Engineering student specializing in Data Science at SJB Institute of Technology, Bangalore. She is passionate about full-stack development, problem solving, Machine Learning and Generative AI."
  },
  {
    keywords: ["skill", "technology", "tech stack", "programming", "languages"],
    answer:
      "Rani works with C, C++, Python, Java and JavaScript. Her frontend technologies include HTML, CSS, React and Next.js. She also works with Node.js, REST APIs, Firebase, MySQL, PostgreSQL and MongoDB. She is exploring Machine Learning and Generative AI."
  },
  {
    keywords: ["project", "projects", "built", "work"],
    answer:
      "Rani has three featured projects. IntelRoute is a smart supply chain platform with route visualization and logistics insights. Financial Trust Shield is an AI-powered financial security concept. Climate Digital Twin explores rainfall prediction using climate datasets and CNN-LSTM models."
  },
  {
    keywords: ["intelroute", "logistics", "supply chain"],
    answer:
      "IntelRoute is a multi-modal logistics platform designed to compare transportation options, visualize routes and provide weather-based logistics insights. It uses JavaScript, Leaflet, Firebase, OSRM and REST APIs."
  },
  {
    keywords: ["financial trust", "trust shield", "hackculture", "financial security"],
    answer:
      "Financial Trust Shield is an AI-powered financial trust concept addressing phishing, deepfakes, digital deception and financial scams through intelligent analysis. It explores AI, Machine Learning, NLP, Python and FastAPI."
  },
  {
    keywords: ["climate", "digital twin", "rainfall", "isro"],
    answer:
      "Climate Digital Twin is an AI-driven concept focused on India's climate. It involves IMD rainfall datasets, data processing and CNN-LSTM-based rainfall prediction using Python and PyTorch."
  },
  {
    keywords: ["education", "college", "degree", "study", "university"],
    answer:
      "Rani is pursuing a Bachelor of Engineering in Computer Science and Engineering, specializing in Data Science, at SJB Institute of Technology. Her expected graduation year is 2028, and her current CGPA is 9.3."
  },
  {
    keywords: ["achievement", "hackathon", "winner", "codestorm"],
    answer:
      "Rani won the CodeStorm Hackathon at SJB Institute of Technology. She also participated in the Agentic AI Ideathon at Atria Institute of Technology and other technical hackathons."
  },
  {
    keywords: ["certification", "certificate", "oracle", "nptel", "google cloud"],
    answer:
      "Rani has completed the Oracle Agentic AI Certified Foundations Associate certification, Google Cloud Study Jams, NPTEL Joy of Computing using Python and NPTEL Large Language Models."
  },
  {
    keywords: ["contact", "email", "reach", "connect"],
    answer:
      "You can contact Rani through her email address rajpurohitrani57@gmail.com. You can also connect with her on GitHub and LinkedIn through the links on this portfolio."
  },
  {
    keywords: ["github", "code", "repository"],
    answer:
      "You can explore Rani's projects and code on GitHub at github.com/rajpurohitrani57-dotcom."
  },
  {
    keywords: ["linkedin", "professional profile"],
    answer:
      "You can connect with Rani on LinkedIn through her portfolio's LinkedIn link."
  },
  {
    keywords: ["resume", "cv"],
    answer:
      "You can download Rani's resume using the Download Resume button in the hero section of this portfolio."
  },
  {
    keywords: ["hobby", "interest", "passionate"],
    answer:
      "Rani enjoys building practical technology solutions, solving programming problems, exploring Artificial Intelligence and developing full-stack applications."
  }
];

function getAnswer(question) {
  const text = question.toLowerCase().replace(/[?!.,]/g, "");

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(text)) {
    return "Hello! Welcome to Rani's portfolio. I'm her voice assistant. You can ask me about her skills, projects, education, achievements or contact details.";
  }

  for (const item of portfolioAnswers) {
    if (item.keywords.some((keyword) => text.includes(keyword))) {
      return item.answer;
    }
  }

  return "I'm sorry, I couldn't find that information in Rani's portfolio. You can ask me about her skills, projects, education, achievements, certifications or contact details.";
}

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(
    "Hello! I'm Rani's voice assistant. Tap the microphone and ask me something about her portfolio."
  );
  const [status, setStatus] = useState("Ready to assist");

  const recognitionRef = useRef(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      if (recognitionRef.current) {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;

        try {
          recognitionRef.current.abort();
        } catch (error) {
          console.log("Recognition cleanup:", error);
        }
      }

      window.speechSynthesis?.cancel();
    };
  }, []);

  const speakAnswer = (text) => {
    if (!("speechSynthesis" in window)) {
      setStatus("Speech output is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 1;
    speech.pitch = 1;

    speech.onstart = () => {
      if (mountedRef.current) {
        setIsSpeaking(true);
        setStatus("Speaking...");
      }
    };

    speech.onend = () => {
      if (mountedRef.current) {
        setIsSpeaking(false);
        setStatus("Ready to assist");
      }
    };

    speech.onerror = (event) => {
      if (mountedRef.current) {
        setIsSpeaking(false);
        setStatus("Speech playback unavailable: " + event.error);
      }
    };

    window.speechSynthesis.speak(speech);
  };

  const processQuestion = (text) => {
    if (!text || !text.trim()) return;

    const response = getAnswer(text);

    setQuestion(text);
    setAnswer(response);
    setStatus("Preparing response...");

    speakAnswer(response);
  };

  // IMPROVED MICROPHONE FUNCTION

const startListening = async () => {
  setStatus("Checking microphone...");

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    setStatus("Voice recognition is not supported. Please use Chrome or Edge.");
    return;
  }

  if (!navigator.mediaDevices?.getUserMedia) {
    setStatus("Microphone access is unavailable. Please use HTTPS or localhost.");
    return;
  }

  window.speechSynthesis?.cancel();
  setIsSpeaking(false);

  // Stop any previous recognition session
  if (recognitionRef.current) {
    const previous = recognitionRef.current;

    previous.onresult = null;
    previous.onerror = null;
    previous.onend = null;

    try {
      previous.abort();
    } catch (error) {
      console.log(error);
    }

    recognitionRef.current = null;
  }

  let microphoneStream;

  try {
    // First verify actual microphone permission
    microphoneStream = await navigator.mediaDevices.getUserMedia({
      audio: true
    });

    // Release the test stream.
    // SpeechRecognition will request its own audio input.
    microphoneStream.getTracks().forEach((track) => track.stop());
    microphoneStream = null;

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      if (!mountedRef.current) return;

      setIsListening(true);
      setStatus("Listening... Speak now!");
    };

    recognition.onresult = (event) => {
      if (!mountedRef.current) return;

      const transcript = event.results[0][0].transcript;

      setIsListening(false);
      processQuestion(transcript);
    };

    recognition.onerror = (event) => {
      if (!mountedRef.current) return;

      setIsListening(false);

      const errors = {
        "not-allowed":
          "Microphone access or browser speech recognition service is blocked. Check browser permissions and try again.",

        "service-not-allowed":
          "Browser speech recognition service is unavailable or blocked.",

        "no-speech":
          "No speech detected. Please try again.",

        "audio-capture":
          "Microphone could not be accessed. Check your microphone device.",

        "network":
          "Speech recognition network error. Check your internet connection.",

        "aborted":
          "Listening was stopped."
      };

      setStatus(
        errors[event.error] ||
        "Speech recognition error: " + event.error
      );

      console.error("Speech recognition error:", event.error);
    };

    recognition.onend = () => {
      if (mountedRef.current) {
        setIsListening(false);
      }
    };

    recognition.start();

    setStatus("Starting microphone...");

  } catch (error) {
    if (microphoneStream) {
      microphoneStream.getTracks().forEach((track) => track.stop());
    }

    setIsListening(false);

    const errors = {
      NotAllowedError:
        "Microphone permission is blocked. Check browser and Windows microphone settings.",

      NotFoundError:
        "No microphone was found. Connect or select a microphone.",

      NotReadableError:
        "Microphone is busy or unavailable. Close other apps using it.",

      SecurityError:
        "Microphone access requires HTTPS or localhost.",

      AbortError:
        "Microphone initialization was interrupted."
    };

    setStatus(
      errors[error.name] ||
      "Unable to access microphone: " + error.message
    );

    console.error("Microphone initialization error:", error);
  }
};

  const stopSpeaking = () => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
    setStatus("Ready to assist");
  };

  const closeAssistant = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (error) {
        console.log(error);
      }
    }

    window.speechSynthesis?.cancel();

    setIsListening(false);
    setIsSpeaking(false);
    setIsOpen(false);
    setStatus("Ready to assist");
  };

  const suggestedQuestions = [
    "Tell me about your projects",
    "What are your technical skills?",
    "Tell me about your achievements"
  ];

  return (
    <div className="voice-assistant">

      {isOpen && (
        <div className="voice-panel">

          <div className="voice-header">
            <div className="voice-header-info">
              <div className="voice-avatar">
                <AudioLines size={23} />
              </div>

              <div>
                <h3>Rani's Voice Assistant</h3>
                <span>
                  <span className="voice-online-dot"></span>
                  Portfolio Assistant
                </span>
              </div>
            </div>

            <button
              className="voice-close"
              onClick={closeAssistant}
              aria-label="Close voice assistant"
            >
              <X size={20} />
            </button>
          </div>

          <div className="voice-main">

            <div
              className={`voice-orb ${
                isListening ? "listening" : ""
              } ${isSpeaking ? "speaking" : ""}`}
            >
              <div className="voice-orb-inner">
                <AudioLines size={38} />
              </div>
            </div>

            <h2>
              {isListening
                ? "I'm listening..."
                : isSpeaking
                ? "Speaking..."
                : "How can I help?"}
            </h2>

            <p className="voice-status">{status}</p>

            <div className="voice-conversation">

              {question && (
                <div className="voice-message voice-question">
                  <span>You asked</span>
                  <p>{question}</p>
                </div>
              )}

              <div className="voice-message voice-response">
                <span>
                  <Sparkles size={13} /> Assistant
                </span>
                <p>{answer}</p>
              </div>

            </div>

            {!question && (
              <div className="voice-suggestions">
                <span>TRY ASKING</span>

                {suggestedQuestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => processQuestion(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}

          </div>

          <div className="voice-controls">

            <button
              type="button"
              className={`voice-mic-button ${
                isListening ? "active" : ""
              }`}
              onClick={() => {
                if (isListening) {
                  recognitionRef.current?.stop();
                } else {
                  startListening();
                }
              }}
              aria-label={
                isListening ? "Stop listening" : "Start voice input"
              }
            >
              {isListening ? (
                <MicOff size={22} />
              ) : (
                <Mic size={22} />
              )}
            </button>

            {isSpeaking && (
              <button
                className="voice-stop-button"
                onClick={stopSpeaking}
              >
                <Square size={15} />
                Stop Speaking
              </button>
            )}

            <span className="voice-control-hint">
              {isListening
                ? "Tap to stop"
                : "Tap microphone to speak"}
            </span>

          </div>

          <div className="voice-footer">
            <Volume2 size={13} />
            Powered by Browser Voice Technology
          </div>

        </div>
      )}

      <button
        type="button"
        className={`voice-launcher ${
          isOpen ? "launcher-active" : ""
        }`}
        onClick={() => {
          if (isOpen) {
            closeAssistant();
          } else {
            setIsOpen(true);
          }
        }}
        aria-label="Open voice assistant"
      >
        {isOpen ? <X size={24} /> : <Mic size={24} />}

        {!isOpen && (
          <span className="voice-launcher-pulse"></span>
        )}
      </button>

    </div>
  );
}
