import { useState } from 'react';
import { checkStrength } from './utils/strengthChecker';
import { checkBreach } from './utils/breachChecker';

function App() {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState(null);
  const [breach, setBreach] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = async (e) => {
    const val = e.target.value;
    setPassword(val);
    setStrength(checkStrength(val));

    if (val.length > 0) {
      setLoading(true);
      const result = await checkBreach(val);
      setBreach(result);
      setLoading(false);
    } else {
      setBreach(null);
    }
  };

  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
      <h2>Password Security Analyzer</h2>
      <input
        type="password"
        value={password}
        onChange={handleChange}
        placeholder="Type a password..."
        style={{ padding: 8, width: 300 }}
      />
      {strength && (
        <div style={{ marginTop: 12 }}>
          <p><b>Strength:</b> {strength.level}</p>
          {strength.feedback.map((f, i) => <p key={i}>• {f}</p>)}
        </div>
      )}
      {loading && <p>Checking breach databases...</p>}
      {breach && !loading && (
        <p style={{ color: breach.breached ? 'red' : 'green' }}>
          {breach.breached
            ? `⚠️ Found in ${breach.count.toLocaleString()} breaches!`
            : "✅ Not found in known breaches"}
        </p>
      )}
    </div>
  );
}

export default App;