export const BILL_OPTIONS = ["R$300 - R$499", "R$500 - R$999", "R$1.000 - R$5.000", "+R$5.000"] as const;

export const ROOF_OPTIONS = ["Cerâmica", "Fibrocimento", "Metálico", "Laje", "Solo"] as const;

export const UFS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
] as const;

export const STEPS = ["Fatura", "Projeto", "Contato"] as const;

export type FormAnswers = {
  fatura: string;
  telhado: string;
  nome: string;
  telefone: string;
  uf: string;
  cidade: string;
};

export const EMPTY_ANSWERS: FormAnswers = {
  fatura: "",
  telhado: "",
  nome: "",
  telefone: "",
  uf: "",
  cidade: "",
};

export type ContactField = "nome" | "telefone" | "uf" | "cidade";
export type ContactErrors = Partial<Record<ContactField, string>>;

/** Máscara brasileira: (83) 9 9999-9999 */
export function maskPhone(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (!d) return "";
  let out = `(${d.slice(0, 2)}`;
  if (d.length >= 3) out += `) ${d.slice(2, 3)}`;
  if (d.length >= 4) out += ` ${d.slice(3, 7)}`;
  if (d.length >= 8) out += `-${d.slice(7, 11)}`;
  return out;
}

export function validateContactField(field: ContactField, a: FormAnswers): string | undefined {
  switch (field) {
    case "nome": {
      const v = a.nome.replace(/\s+/g, " ").trim();
      if (!v) return "Informe seu nome completo.";
      if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' .-]+$/.test(v)) return "Use apenas letras no nome.";
      if (v.split(" ").filter((p) => p.length >= 2).length < 2) return "Informe nome e sobrenome.";
      return;
    }
    case "telefone": {
      const d = a.telefone.replace(/\D/g, "");
      if (!d) return "Informe seu telefone com DDD.";
      if (d.length < 11) return "Número incompleto. Use DDD + 9 dígitos.";
      if (!/^[1-9][1-9]9\d{8}$/.test(d)) return "Informe um celular válido com DDD.";
      return;
    }
    case "uf":
      return (UFS as readonly string[]).includes(a.uf) ? undefined : "Selecione o estado.";
    case "cidade": {
      const v = a.cidade.trim();
      if (!v) return "Informe sua cidade.";
      if (v.length < 2 || !/[A-Za-zÀ-ÿ]/.test(v)) return "Informe uma cidade válida.";
      return;
    }
  }
}

export function validateContact(a: FormAnswers): ContactErrors {
  const errors: ContactErrors = {};
  (["nome", "telefone", "uf", "cidade"] as ContactField[]).forEach((f) => {
    const msg = validateContactField(f, a);
    if (msg) errors[f] = msg;
  });
  return errors;
}
