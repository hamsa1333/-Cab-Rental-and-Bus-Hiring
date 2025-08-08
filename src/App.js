import { useEffect } from "react";

function App() {
  useEffect(() => {
    (function (d, m) {
      var kommunicateSettings = {
        appId: "4a3bd1234567890a1b2cdef3",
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
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>🚌 Bus Hiring & 🚖 Cab Rental Portal</h1>
      <p>Welcome! Use the chatbot in the corner to:</p>
      <ul>
        <li>🗺️ Ask about available routes</li>
        <li>📅 Book your trip easily</li>
        <li>💬 Get instant customer support</li>
      </ul>
    </div>
  );
}

export default App;
