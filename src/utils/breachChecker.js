import sha1 from 'crypto-js/sha1';

export async function checkBreach(password) {
  const hash = sha1(password).toString().toUpperCase();
  const prefix = hash.slice(0, 5);   // first 5 chars sent to API
  const suffix = hash.slice(5);      // rest stays local, never sent

  const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
  const text = await response.text();

  const lines = text.split('\n');
  for (const line of lines) {
    const [hashSuffix, count] = line.split(':');
    if (hashSuffix === suffix) {
      return { breached: true, count: parseInt(count) };
    }
  }
  return { breached: false, count: 0 };
}