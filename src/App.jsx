import { useEffect } from "react";

function App() {
  useEffect(() => {
    (function (d, m) {
      var kommunicateSettings = {
        appId: "4a3bd1234567890a1b2cdef3", // ✅ Replace this with your real appId
        popupWidget: true,
        automaticChatOpenOnNavigation: true,
      };
      var s = document.createElement("script");
      s.type = "text/javascript";
      s.async = true;
      s.src = "https://widget.kommunicate.io/v2/kommunicate.app";
      var h = document.getElementsByTagName("head")[0];
      h.appendChild(s);
      window.kommunicate = m;
      m._globals = kommunicateSettings;
    })(document, window.kommunicate || {});
  }, []);

  return (
    <div style={{
      padding: "2rem",
      fontFamily: "Arial",
      textAlign: "center",
      backgroundColor: "#f9f9f9",
      minHeight: "100vh"
    }}>
      <h1 style={{ color: "#2c3e50" }}>🚖 Cab Rental & 🚌 Bus Hiring Portal</h1>
      <p style={{ fontSize: "1.2rem" }}>
        Welcome to your travel assistant!<br />
        You can now book a cab or hire a bus easily.
      </p>
      <p style={{ fontSize: "1rem", marginTop: "1.5rem" }}>
        🗺️ Ask about available routes <br />
        📅 Check bus schedules <br />
        💬 Or just ask the chatbot anything!
      </p>
      <p style={{ fontSize: "1rem", marginTop: "2rem", color: "#555" }}>
        👇 The chatbot is in the bottom right corner.
      </p>
    </div>
  );
}

export default App;
