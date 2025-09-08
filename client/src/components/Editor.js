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

    // ✅ FIXED: Proper change handler
    editor.on("change", (instance, changes) => {
      const { origin } = changes;
      const code = instance.getValue();
      onCodeChange(code);
      
      // Only emit if change was from user typing (not from receiving updates)
      if (origin !== "setValue" && socketRef.current) {
        console.log('📝 Emitting CODE_CHANGE to room:', roomId);
        socketRef.current.emit(ACTIONS.CODE_CHANGE, {
          roomId,
          code,
        });
      }
    });

    // ✅ CRITICAL FIX: Listen for remote code changes
    const handleRemoteCodeChange = ({ code }) => {
      console.log('📥 Received remote code change');
      const currentCode = editor.getValue();
      if (currentCode !== code) {
        editor.setValue(code);
      }
    };

    // Set up the listener
    if (socketRef.current) {
      socketRef.current.on(ACTIONS.CODE_CHANGE, handleRemoteCodeChange);
    }

    // Cleanup
    return () => {
      if (socketRef.current) {
        socketRef.current.off(ACTIONS.CODE_CHANGE, handleRemoteCodeChange);
      }
      editor.toTextArea();
    };
  }, [roomId, socketRef, onCodeChange]);

  return (
    <div style={{ height: "600px" }}>
      <textarea id="realtimeEditor"></textarea>
    </div>
  );
}

export default Editor;
