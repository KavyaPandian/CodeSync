import React from 'react';
import Avatar from 'react-avatar';

function Client({username}) {
  return (
    <div 
      className="d-flex align-items-center mb-3 p-2 rounded"
      style={{
        backgroundColor: '#16213e',
        border: '1px solid #2a3441'
      }}
    >
      <Avatar 
        name={username.toString()} 
        size={32} 
        round="6px"
        className="me-2"
        textSizeRatio={1.75}
        style={{ fontSize: '12px' }}
      />
      <span 
        style={{ 
          color: '#ffffff', 
          fontSize: '14px',
          fontWeight: '500'
        }}
      >
        {username.toString()}
      </span>
    </div>
  );
}

export default Client;
