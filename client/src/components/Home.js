import React, { useState } from "react";
import { v4 as uuid } from "uuid";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Home() {
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");

  const navigate = useNavigate();

  const generateRoomId = (e) => {
    e.preventDefault();
    const Id = uuid();
    setRoomId(Id);
    toast.success("Room Id is generated");
  };

  const joinRoom = () => {
    if (!roomId || !username) {
      toast.error("Both the field is requried");
      return;
    }

    // redirect
    navigate(`/editor/${roomId}`, {
      state: {
        username,
      },
    });
    toast.success("room is created");
  };

  // when enter then also join
  const handleInputEnter = (e) => {
    if (e.code === "Enter") {
      joinRoom();
    }
  };

  return (
    <div 
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ 
        backgroundColor: '#0f0f23',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-6 col-lg-5 col-xl-4">
            <div 
              className="p-5"
              style={{
                backgroundColor: '#1a1a2e',
                borderRadius: '16px',
                border: '1px solid #16213e'
              }}
            >
              {/* Logo - Fixed sizing and visibility */}
              <div className="text-center mb-5">
                <img
                  src="/images/codesync.png"
                  alt="CodeSync"
                  className="img-fluid"
                  style={{ 
                    maxHeight: '120px',
                    minHeight: '80px',
                    maxWidth: '100%',
                    height: 'auto',
                    filter: 'brightness(1.1) contrast(1.1)',
                    padding: '10px'
                  }}
                />
              </div>

              {/* Room ID Input */}
              <div className="mb-4">
                <input
                  type="text"
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value)}
                  className="form-control"
                  placeholder="Room ID"
                  onKeyUp={handleInputEnter}
                  style={{
                    backgroundColor: '#16213e',
                    border: '1px solid #2a3441',
                    borderRadius: '8px',
                    color: '#ffffff',
                    padding: '14px 16px',
                    fontSize: '15px',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#4f46e5'}
                  onBlur={(e) => e.target.style.borderColor = '#2a3441'}
                />
              </div>

              {/* Username Input */}
              <div className="mb-4">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="form-control"
                  placeholder="Username"
                  onKeyUp={handleInputEnter}
                  style={{
                    backgroundColor: '#16213e',
                    border: '1px solid #2a3441',
                    borderRadius: '8px',
                    color: '#ffffff',
                    padding: '14px 16px',
                    fontSize: '15px',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#4f46e5'}
                  onBlur={(e) => e.target.style.borderColor = '#2a3441'}
                />
              </div>

              {/* Join Button */}
              <button
                onClick={joinRoom}
                className="btn w-100 mb-4"
                style={{
                  backgroundColor: '#4f46e5',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'white',
                  padding: '14px',
                  fontSize: '15px',
                  fontWeight: '500',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#4338ca'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#4f46e5'}
              >
                Join Room
              </button>

              {/* Divider */}
              <div className="d-flex align-items-center mb-4">
                <div className="flex-grow-1" style={{ height: '1px', backgroundColor: '#2a3441' }}></div>
                <span 
                  className="px-3"
                  style={{ color: '#64748b', fontSize: '13px' }}
                >
                  or
                </span>
                <div className="flex-grow-1" style={{ height: '1px', backgroundColor: '#2a3441' }}></div>
              </div>

              {/* Create Room Button */}
              <button
                onClick={generateRoomId}
                className="btn w-100"
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid #2a3441',
                  borderRadius: '8px',
                  color: '#94a3b8',
                  padding: '14px',
                  fontSize: '15px',
                  fontWeight: '500',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => {
                  e.target.style.borderColor = '#4f46e5';
                  e.target.style.color = '#ffffff';
                }}
                onMouseOut={(e) => {
                  e.target.style.borderColor = '#2a3441';
                  e.target.style.color = '#94a3b8';
                }}
              >
                Create New Room
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for placeholder text */}
      <style jsx>{`
        ::placeholder {
          color: #64748b !important;
        }
        
        input:focus::placeholder {
          color: #94a3b8 !important;
        }
      `}</style>
    </div>
  );
}

export default Home;
