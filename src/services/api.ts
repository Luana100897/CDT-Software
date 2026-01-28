import type { User } from "../types/users";

const CITIES = [
  "São José dos Campos",
  "Jacareí",
  "Taubaté",
  "Caçapava",
  "Pindamonhangaba",
];

const COMPANIES = [
  "CDT Software",
  "CDT Labs",
  "CDT Digital",
  "CDT Solutions",
  "CDT Tech",
];

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok) {
    throw new Error("Erro ao buscar usuários");
  }

  const data = await response.json();

  return data.map((u: any, index: number) => ({
    id: u.id,

    name:
      ["Paulina Aparecida", "Luana Caroline", "Mariana Oliveira", "Rafael Costa", "Ana Paula Lima"][
        index
      ] ?? u.name,

    email:
      [
        "paulina@cdtsoftware.com",
        "luana@cdtsoftware.com",
        "mariana@cdtsoftware.com",
        "rafael@cdtsoftware.com",
        "ana@cdtsoftware.com",
      ][index] ?? u.email,

    phone:
      ["(12) 98816-5018", "(12) 99173-3125", "(21) 98888-1122", "(31) 99666-7788", "(19) 99444-5566"][
        index
      ] ?? u.phone,

    address: {
      city: CITIES[index % CITIES.length],
    },

    // ✅ Empresa (alinhado ao desafio)
    company: {
      name: COMPANIES[index % COMPANIES.length],
    },
  }));
}
