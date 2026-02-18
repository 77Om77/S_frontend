import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import { useAuth } from "../../auth/AuthContext";

export default function BookTable() {
  const { user } = useAuth();

  const [tables, setTables] = useState([]);
  const [selectedTableId, setSelectedTableId] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" }); // { text, type: 'success'|'error' }

  useEffect(() => {
    api.get("/snooker-tables")
      .then(res => setTables(res.data))
      .catch(err => console.error("Failed to load tables", err));
  }, []);

  const handleBook = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    if (!user?.id) {
      setMessage({ text: "❌ User not logged in properly", type: "error" });
      return;
    }

    if (!selectedTableId || !bookingDate || !timeSlot) {
      setMessage({ text: "❌ Please select table, date and time slot", type: "error" });
      return;
    }

    try {
      const payload = {
        userId: parseInt(user.id),
        snookerTableId: parseInt(selectedTableId),
        bookingDate: bookingDate,
        timeSlot: timeSlot,
        status: "PENDING"
      };

      console.log("Booking payload:", payload);

      const res = await api.post("/bookings", payload);

      console.log("Booking response:", res.data);

      setMessage({ text: "✅ Booking successful!", type: "success" });

      // Optional: reset form
      setSelectedTableId("");
      setBookingDate("");
      setTimeSlot("");
    } catch (err) {
      console.error("Booking failed:", err.response || err);

      const backendError = err.response?.data;

      let errorMsg = "❌ Booking failed. Check backend logs.";

      if (typeof backendError === "string") {
        errorMsg = backendError;
      } else if (backendError?.message) {
        errorMsg = backendError.message;
      } else if (backendError?.error) {
        errorMsg = backendError.error;
      } else if (backendError?.details) {
        errorMsg = backendError.details;
      }

      setMessage({ text: errorMsg, type: "error" });
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">
        <span>🎯</span> Book Snooker Table
      </h2>

      {message.text && (
        <div
          className={`message ${message.type === "success" ? "message-success" : "message-error"}`}
          style={{
            marginBottom: 16,
            padding: "10px 16px",
            borderRadius: "30px",
            fontWeight: 600,
            backgroundColor: message.type === "success" ? "#E8F5E9" : "#FFEBEE",
            color: message.type === "success" ? "#2E7D32" : "#C62828",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}
        >
          <span>{message.type === "success" ? "✅" : "❌"}</span>
          {message.text}
        </div>
      )}

      <form onSubmit={handleBook} className="book-form">
        <div className="form-row">
          <div className="form-group">
            <label>Select Table</label>
            <select
              value={selectedTableId}
              onChange={(e) => setSelectedTableId(e.target.value)}
              className="form-control"
            >
              <option value="">Select Table</option>
              {tables.map(t => (
                <option key={t.id} value={t.id}>
                  {t.name} - {t.city || t.location || ""}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Select Date</label>
            <input
              type="date"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label>Time Slot</label>
            <input
              type="text"
              placeholder="e.g. 6AM - 7AM"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="form-control"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-approve">
            <span>✅</span> Book Table
          </button>
        </div>
      </form>
    </div>
  );
}