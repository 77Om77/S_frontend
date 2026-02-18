import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import { useAuth } from "../../auth/AuthContext";
import "../../styles/ownerTables.css";

export default function ManageTables() {
  const { user } = useAuth();
  console.log("LOGGED IN OWNER:", user);

  const [tables, setTables] = useState([]);
  const [form, setForm] = useState({
    name: "",
    city: "",
    pricePerHour: ""
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // ✅ Load ONLY this owner's tables
  const load = async () => {
    try {
      if (!user?.id) return;

      setLoading(true);

      const res = await api.get(`/snooker-tables/owner/${user.id}`);

      setTables(res.data || []);
    } catch (err) {
      console.error("Failed to load tables", err);
      setError("Failed to load tables. Please refresh.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [user]);

  // Add table
  const addTable = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.city || !form.pricePerHour) {
      setError("All fields are required.");
      return;
    }

    try {
      setSaving(true);

      await api.post("/snooker-tables", {
        name: form.name,
        city: form.city,         // backend uses city now (I added it in entity)
        location: form.city,     // maintain backward compat if needed, or if backend uses location too
        pricePerHour: Number(form.pricePerHour),
        ownerId: user.id,        // ✅ OWNER LINKED
        available: true
      });

      setForm({ name: "", city: "", pricePerHour: "" });
      load();
    } catch (err) {
      console.error("Failed to add table", err);
      setError("Failed to add table. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="owner-page">
      <h1>Manage Snooker Tables</h1>

      {error && (
        <div style={{ marginBottom: 12, color: "#dc2626", fontWeight: 600 }}>
          {error}
        </div>
      )}

      <form className="snooker-form" onSubmit={addTable}>
        <input
          placeholder="Table Name / Number"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="City / Area"
          value={form.city}
          onChange={(e) =>
            setForm({ ...form, city: e.target.value })
          }
        />

        <input
          placeholder="Price Per Hour"
          type="number"
          min="0"
          value={form.pricePerHour}
          onChange={(e) =>
            setForm({ ...form, pricePerHour: e.target.value })
          }
        />

        <button
          type="submit"
          className="btn-primary"
          disabled={saving}
        >
          {saving ? "Adding..." : "+ Add Table"}
        </button>
      </form>

      <div className="table-card">
        {loading ? (
          <p style={{ padding: 20, textAlign: "center" }}>
            Loading tables...
          </p>
        ) : (
          <table className="styled-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Table Name</th>
                <th>City</th>
                <th>Price / Hour (₹)</th>
              </tr>
            </thead>

            <tbody>
              {tables.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.name}</td>
                  <td>{t.city || t.location || "-"}</td>
                  <td>₹ {t.pricePerHour}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loading && tables.length === 0 && (
          <p style={{ padding: 20, textAlign: "center", color: "#6b7280" }}>
            No tables found. Add your first table.
          </p>
        )}
      </div>
    </div>
  );
}
