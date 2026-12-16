export function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}
