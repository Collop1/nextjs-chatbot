export default function ToneSelector({ selectedTone, onToneChange }) {
  return (
    <select 
      value={selectedTone} 
      onChange={(e) => onToneChange(e.target.value)}
      style={{ padding: '0.5rem', marginBottom: '1rem' }}
    >
      <option value="default">Default Tone</option>
      <option value="professional">Professional</option>
      <option value="friendly">Friendly</option>
      <option value="humorous">Humorous</option>
      <option value="concise">Concise</option>
    </select>
  );
}