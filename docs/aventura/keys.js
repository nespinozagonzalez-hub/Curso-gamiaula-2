const digests = [
  "b16a646727244b8296b45c0b62e13709e60b0c04fee4096d779f4de7f2406778",
  "e45372d5596fd6c71a35b37209c12251d98ab311b16cd7176345ce207df838e4",
  "9378d0d1b93e4ee2c321d4c274dced854fd5eda8d8eb08de868d5963eaf31ea5",
  "c2dbe4ed241ae7ab038eb1ea2531f7677381057e6f3804629dee8086940fd39d"
];

export async function matchesKey(id, input) {
  const code = input.trim().toUpperCase();
  if (!/^[A-Z2-9]{8}$/.test(code) || !digests[id - 1]) return false;
  const bytes = new TextEncoder().encode(code);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(hash)].map(byte => byte.toString(16).padStart(2, '0')).join('') === digests[id - 1];
}
