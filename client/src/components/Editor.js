import React, { useEffect, useRef } from "react";
import "codemirror/mode/javascript/javascript";
import "codemirror/theme/dracula.css";
import "codemirror/addon/edit/closetag";
import "codemirror/addon/edit/closebrackets";
import "codemirror/lib/codemirror.css";
import CodeMirror from "codemirror";
import { ACTIONS } from "../Actions";

function Editor({ socketRef, roomId, onCodeChange }) {
  const editorRef = useRef(null);

  // Initialize CodeMirror and set up code change event
  useEffect(() => {
    const editor = CodeMirror.fromTextArea(
      document.getElementById("realtimeEditor"),
      {
        mode: { name: "javascript", json: true },
        theme: "dracula",
        autoCloseTags: true,
        autoCloseBrackets: true,
        lineNumbers: true,
      }
    );
    editorRef.current = editor;

    editor.setSize(null, "100%");
    
    editor.on("change", (instance, changes) => {
      const { origin } = changes;
      const code = instance.getValue();
      onCodeChange(code);
      
      if (origin !== "setValue" && socketRef.current) {
        console.log('📝 Emitting CODE_CHANGE to room:', roomId); // Debug log
        socketRef.current.emit(ACTIONS.CODE_CHANGE, {
          roomId,
          code,
        });
      }
    });

    // Cleanup CodeMirror instance
    return () => {
      editor.toTextArea();
    };
  }, [onCodeChange, roomId, socketRef]);

  // Listen for code changes from the server
  useEffect(() => {
    const socket = socketRef.current;
    const editor = editorRef.current;

    if (socket && editor) {
      const handler = ({ code }) => {
        console.log('📥 Received CODE_CHANGE from server'); // Debug log
        if (code !== null) {
          editor.setValue(code);
        }
      };
      
      socket.on(ACTIONS.CODE_CHANGE, handler);

      return () => {
        socket.off(ACTIONS.CODE_CHANGE, handler);
      };
    }
  }, [socketRef, editorRef]);

  return (
    <div style={{ height: "600px" }}>
      <textarea id="realtimeEditor"></textarea>
    </div>
  );
}

export default Editor;
