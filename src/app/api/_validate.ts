export function clean(v: unknown, max = 500): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}
export function validContact(name: string, phone: string, email: string): string | null {
  if (name.length < 2) return "Add your name.";
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) return "Add a 10-digit mobile number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Check the email address.";
  return null;
}
