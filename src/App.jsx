import { useEffect, useState } from "react";

const BASE_URL = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT_CODE = "2509-FTB-CT-WEB-PT"; // <-- this is the correct code for you
const API_URL = `${BASE_URL}/${COHORT_CODE}/guests`;

export default function App() {
  const [guests, setGuests] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch all guests once when the app loads
  useEffect(() => {
    async function loadGuests() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`Error ${res.status}`);
        const data = await res.json();
        setGuests(data.data); // API shape: { success: true, data: [...] }
      } catch (err) {
        setError("Failed to load guests.");
      } finally {
        setLoading(false);
      }
    }

    loadGuests();
  }, []);

  // Fetch selected guest details
  useEffect(() => {
    if (!selectedId) return;

    async function loadGuestDetails() {
      setDetailLoading(true);
      setError("");

      try {
        const res = await fetch(`${API_URL}/${selectedId}`);
        if (!res.ok) throw new Error(`Error ${res.status}`);
        const data = await res.json();
        setSelectedGuest(data.data); // API shape: { success: true, data: {...} }
      } catch (err) {
        setError("Failed to load guest details.");
      } finally {
        setDetailLoading(false);
      }
    }

    loadGuestDetails();
  }, [selectedId]);

  return (
    <div className="app-container">
      <h1>Guest List</h1>

      {error && <p className="error">{error}</p>}

      {/* LIST VIEW */}
      {!selectedId && !loading && (
        <>
          <table className="guest-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>

            <tbody>
              {guests.map((guest) => (
                <tr
                  key={guest.id}
                  onClick={() => setSelectedId(guest.id)}
                  className="guest-row"
                >
                  <td>{guest.name}</td>
                  <td>{guest.email}</td>
                  <td>{guest.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="hint">Click a guest to see more details.</p>
        </>
      )}

      {loading && <p>Loading guests…</p>}

      {/* DETAIL VIEW */}
      {selectedId && (
        <div className="details">
          <button className="back-btn" onClick={() => setSelectedId(null)}>
            ← Back
          </button>

          {detailLoading && <p>Loading details…</p>}

          {selectedGuest && !detailLoading && (
            <>
              <h2>{selectedGuest.name}</h2>
              <p>
                <strong>Email:</strong> {selectedGuest.email}
              </p>
              <p>
                <strong>Phone:</strong> {selectedGuest.phone}
              </p>

              {/* The API sometimes includes these fields */}
              {selectedGuest.bio && (
                <p>
                  <strong>Bio:</strong> {selectedGuest.bio}
                </p>
              )}
              {selectedGuest.job && (
                <p>
                  <strong>Job:</strong> {selectedGuest.job}
                </p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
