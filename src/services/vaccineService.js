// Fonte única de verdade para lógica de vacinas.
// vaccineUtils.js foi removido — use este arquivo em todos os componentes.
import rawVaccines from "../data/vaccines.json";

function parseRecommendedMonths(label) {
  if (!label) return null;
  const text = label.toLowerCase();
  if (text.includes("ao nascer")) return 0;
  if (text.includes("9 anos")) return 108;
  if (text.includes("4 anos")) return 48;
  const match = text.match(/(\d+)\s*mes/);
  return match ? Number(match[1]) : null;
}

export const VACCINES = rawVaccines.map((item, index) => {
  const recommendedMonths = parseRecommendedMonths(item.campos["idade/meses recomendados"]);
  return {
    id: item.campos.id ?? index + 1,
    name: item.campos.nome,
    group: item.campos["idade/meses recomendados"],
    groupMonths: recommendedMonths,
    dose: item.campos["número de doses"] === 1
      ? "Dose Única"
      : `${item.campos["número de doses"]} doses`,
    diseases: Array.isArray(item.campos["doenças que previne"])
      ? item.campos["doenças que previne"]
      : [item.campos["doenças que previne"]],
    diseasesLabel: Array.isArray(item.campos["doenças que previne"])
      ? item.campos["doenças que previne"].join(", ")
      : item.campos["doenças que previne"],
    where: item.campos["onde tomar"],
    observations: item.campos["observações"],
    description: item.descricao,
    raw: item,
  };
});

export function getVaccineStatus(vaccine, ageMonths, takenIds) {
  if (takenIds.includes(vaccine.id)) return "taken";
  if (ageMonths === null || vaccine.groupMonths === null) return "future";
  const diff = ageMonths - vaccine.groupMonths;
  if (diff >= 2) return "delayed";
  if (diff >= -1) return "upcoming";
  return "future";
}

export function getVaccineGroups() {
  const map = {};
  VACCINES.forEach((vaccine) => {
    if (!map[vaccine.group]) {
      map[vaccine.group] = {
        label: vaccine.group,
        months: vaccine.groupMonths,
        vaccines: [],
      };
    }
    map[vaccine.group].vaccines.push(vaccine);
  });
  return Object.values(map).sort((a, b) => {
    if (a.months === null) return 1;
    if (b.months === null) return -1;
    return a.months - b.months;
  });
}

export function computeStats(child, ageMonths) {
  if (!child) return null;
  const taken = VACCINES.filter((v) => child.takenIds.includes(v.id)).length;
  const delayed = VACCINES.filter(
    (v) => getVaccineStatus(v, ageMonths, child.takenIds) === "delayed"
  ).length;
  const upcoming = VACCINES.filter(
    (v) => getVaccineStatus(v, ageMonths, child.takenIds) === "upcoming"
  ).length;
  const next = VACCINES.find(
    (v) => getVaccineStatus(v, ageMonths, child.takenIds) === "upcoming"
  );
  return { taken, delayed, upcoming, total: VACCINES.length, next };
}

export function getVaccineById(id) {
  return VACCINES.find((v) => v.id === id);
}
