import React, { useEffect, useRef, useState } from "react";
import Client from "./Client";
import Editor from "./Editor";
import { initSocket } from "../socket";
import { ACTIONS } from "../Actions";
import {
  useNavigate,
  useLocation,
  Navigate,
  useParams,
} from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "axios";

// List of supported languages
const LANGUAGES = [
  "python3",
  "java",
  "cpp",
  "nodejs",
  "c",
  "ruby",
  "go",
  "scala",
  "bash",
  "sql",
  "pascal",
  "csharp",
  "php",
  "swift",
  "rust",
  "r",
];

function EditorPage() {

  console.log('🔧 Backend URL:', process.env.REACT_APP_BACKEND_URL);


  const [clients, setClients] = useState([]);
  const [output, setOutput] = useState("");
  const [isCompileWindowOpen, setIsCompileWindowOpen] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("python3");
  const codeRef = useRef(null);

  const Location = useLocation();
  const navigate = useNavigate();
  const { roomId } = useParams();

  const socketRef = useRef(null);

  useEffect(() => {
    const init = async () => {
    const handleErrors = (err) => {
      console.log("Error", err);
      toast.error("Socket connection failed, Try again later");
      navigate("/");
    };

    socketRef.current = await initSocket();
    socketRef.current.on("connect_error", (err) => handleErrors(err));
    socketRef.current.on("connect_failed", (err) => handleErrors(err));

    socketRef.current.emit(ACTIONS.JOIN, {
      roomId,
      username: Location.state?.username,
    });
    console.log('🏠 Joining room:', roomId, 'as:', Location.state?.username); // Debug

    socketRef.current.on(ACTIONS.JOINED, ({ clients, username, socketId }) => {
      console.log('👥 User joined:', username, 'Clients:', clients); // Debug
      if (username !== Location.state?.username) {
        toast.success(`${username} joined the room.`);
      }
      setClients(clients);
      socketRef.current.emit(ACTIONS.SYNC_CODE, {
        code: codeRef.current,
        socketId,
      });
    });

    socketRef.current.on(ACTIONS.DISCONNECTED, ({ socketId, username }) => {
      console.log('👋 User left:', username); // Debug
      toast.success(`${username} left the room`);
      setClients((prev) => {
        return prev.filter((client) => client.socketId !== socketId);
      });
    });
  };
  init();

    return () => {
      socketRef.current && socketRef.current.disconnect();
      socketRef.current && socketRef.current.off(ACTIONS.JOINED);
      socketRef.current && socketRef.current.off(ACTIONS.DISCONNECTED);
    };
  }, [Location.state?.username, navigate, roomId]);

  if (!Location.state) {
    return <Navigate to="/" />;
  }

  const copyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      toast.success(`Room ID is copied`);
    } catch (error) {
      console.log(error);
      toast.error("Unable to copy the room ID");
    }
  };

  const leaveRoom = async () => {
    navigate("/");
  };

  const runCode = async () => {
    setIsCompiling(true);
    try {
      // ✅ Updated to use environment variable
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
      const response = await axios.post(`${BACKEND_URL}/compile`, {
        code: codeRef.current,
        language: selectedLanguage,
      });
      console.log("Backend response:", response.data);
      setOutput(response.data.output || JSON.stringify(response.data));
    } catch (error) {
      console.error("Error compiling code:", error);
      setOutput(error.response?.data?.error || "An error occurred");
    } finally {
      setIsCompiling(false);
    }
  };

  const toggleCompileWindow = () => {
    setIsCompileWindowOpen(!isCompileWindowOpen);
  };

  return (
    <div 
      className="vh-100 d-flex flex-column"
      style={{ 
        backgroundColor: '#0f0f23',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}
    >
      <div className="row flex-grow-1 g-0">
        {/* Sidebar */}
        <div 
          className="col-md-3 col-lg-2 d-flex flex-column"
          style={{
            backgroundColor: '#1a1a2e',
            borderRight: '1px solid #16213e'
          }}
        >
          {/* Logo - Fixed sizing and visibility */}
          <div className="p-4 text-center">
            <img
              src="/images/codesync.png"
              alt="CodeSync"
              className="img-fluid"
              style={{ 
                maxHeight: '80px',
                minHeight: '60px',
                maxWidth: '100%',
                height: 'auto',
                filter: 'brightness(1.2) contrast(1.1)',
                padding: '8px'
              }}
            />
          </div>

          {/* Members Section */}
          <div className="px-4 pb-3">
            <h6 
              className="mb-3"
              style={{ 
                color: '#64748b', 
                fontSize: '13px', 
                fontWeight: '500',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
            >
              Members ({clients.length})
            </h6>
            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {clients.map((client) => (
                <Client key={client.socketId} username={client.username} />
              ))}
            </div>
          </div>

          {/* Room Info */}
          <div className="px-4 pb-3">
            <div 
              className="p-3 rounded"
              style={{ backgroundColor: '#16213e', border: '1px solid #2a3441' }}
            >
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span 
                  style={{ 
                    color: '#64748b', 
                    fontSize: '12px',
                    textTransform: 'uppercase'
                  }}
                >
                  Room ID
                </span>
              </div>
              <p 
                className="mb-2"
                style={{ 
                  color: '#ffffff', 
                  fontSize: '13px',
                  fontFamily: 'monospace',
                  wordBreak: 'break-all'
                }}
              >
                {roomId}
              </p>
              <button 
                className="btn btn-sm w-100"
                onClick={copyRoomId}
                style={{
                  backgroundColor: '#4f46e5',
                  border: 'none',
                  borderRadius: '6px',
                  color: 'white',
                  fontSize: '12px',
                  padding: '8px 12px',
                  fontWeight: '500'
                }}
              >
                Copy ID
              </button>
            </div>
          </div>

          {/* Leave Button */}
          <div className="mt-auto p-4">
            <button 
              className="btn w-100"
              onClick={leaveRoom}
              style={{
                backgroundColor: 'transparent',
                border: '1px solid #ef4444',
                borderRadius: '8px',
                color: '#ef4444',
                padding: '12px',
                fontSize: '14px',
                fontWeight: '500',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = '#ef4444';
                e.target.style.color = '#ffffff';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#ef4444';
              }}
            >
              Leave Room
            </button>
          </div>
        </div>

        {/* Main Editor Area */}
        <div className="col-md-9 col-lg-10 d-flex flex-column">
          {/* Top Bar */}
          <div 
            className="d-flex justify-content-between align-items-center p-3"
            style={{
              backgroundColor: '#1a1a2e',
              borderBottom: '1px solid #16213e'
            }}
          >
            <div className="d-flex align-items-center">
              <span 
                style={{ 
                  color: '#64748b', 
                  fontSize: '14px',
                  marginRight: '12px'
                }}
              >
                Language:
              </span>
              <select
                className="form-select"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                style={{
                  backgroundColor: '#16213e',
                  border: '1px solid #2a3441',
                  borderRadius: '6px',
                  color: '#ffffff',
                  fontSize: '14px',
                  padding: '8px 12px',
                  width: 'auto'
                }}
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang} style={{ backgroundColor: '#16213e' }}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <button
              className="btn"
              onClick={toggleCompileWindow}
              style={{
                backgroundColor: isCompileWindowOpen ? '#ef4444' : '#4f46e5',
                border: 'none',
                borderRadius: '6px',
                color: 'white',
                fontSize: '14px',
                padding: '8px 16px',
                fontWeight: '500'
              }}
            >
              {isCompileWindowOpen ? 'Close Console' : 'Open Console'}
            </button>
          </div>

          {/* Editor */}
          <div className="flex-grow-1">
            <Editor
              socketRef={socketRef}
              roomId={roomId}
              onCodeChange={(code) => {
                codeRef.current = code;
              }}
            />
          </div>
        </div>
      </div>

      {/* Console Window */}
      {isCompileWindowOpen && (
        <div
          style={{
            backgroundColor: '#1a1a2e',
            borderTop: '1px solid #16213e',
            height: '300px',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {/* Console Header */}
          <div 
            className="d-flex justify-content-between align-items-center p-3"
            style={{ borderBottom: '1px solid #16213e' }}
          >
            <h6 
              className="mb-0"
              style={{ 
                color: '#ffffff', 
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Console Output ({selectedLanguage})
            </h6>
            <button
              className="btn"
              onClick={runCode}
              disabled={isCompiling}
              style={{
                backgroundColor: isCompiling ? '#64748b' : '#10b981',
                border: 'none',
                borderRadius: '6px',
                color: 'white',
                fontSize: '14px',
                padding: '8px 16px',
                fontWeight: '500'
              }}
            >
              {isCompiling ? 'Running...' : 'Run Code'}
            </button>
          </div>

          {/* Console Output */}
          <div 
            className="flex-grow-1 p-3"
            style={{ 
              backgroundColor: '#16213e',
              overflow: 'auto'
            }}
          >
            <pre 
              style={{
                color: output.includes('error') || output.includes('Error') ? '#ef4444' : '#10b981',
                fontSize: '13px',
                fontFamily: 'ui-monospace, monospace',
                margin: 0,
                whiteSpace: 'pre-wrap',
                wordWrap: 'break-word'
              }}
            >
              {output || 'Output will appear here after running code...'}
            </pre>
          </div>
        </div>
      )}

      {/* Custom CSS for select dropdown */}
      <style jsx>{`
        select option {
          background-color: #16213e !important;
          color: #ffffff !important;
        }
      `}</style>
    </div>
  );
}

export default EditorPage;
