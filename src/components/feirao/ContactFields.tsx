import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UFS, maskPhone, type ContactErrors, type ContactField, type FormAnswers } from "@/lib/form";
import { cn } from "@/lib/utils";
import { FieldError } from "./StepParts";

type ContactFieldsProps = {
  answers: FormAnswers;
  errors: ContactErrors;
  onChange: (field: ContactField, value: string) => void;
  onBlur: (field: ContactField) => void;
};

const fieldBase =
  "h-14 rounded-xl border-input bg-white px-4 text-base text-navy-900 shadow-none transition-[border-color,box-shadow] placeholder:text-navy-300 hover:border-navy-300 focus-visible:border-navy-600 focus-visible:ring-4 focus-visible:ring-navy-600/10 focus-visible:ring-offset-0 md:text-base";
const fieldInvalid = "border-destructive/70 bg-red-50/40 hover:border-destructive focus-visible:border-destructive focus-visible:ring-destructive/10";

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <Label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-navy-800">
      {children} <span className="text-sun-600" aria-hidden="true">*</span>
    </Label>
  );
}

export function ContactFields({ answers, errors, onChange, onBlur }: ContactFieldsProps) {
  const describe = (f: ContactField) => (errors[f] ? `${f}-erro` : undefined);

  return (
    <div className="space-y-5">
      <div>
        <FieldLabel htmlFor="nome">Nome completo</FieldLabel>
        <Input
          id="nome"
          name="nome"
          autoComplete="name"
          autoCapitalize="words"
          placeholder="Seu nome e sobrenome"
          maxLength={80}
          value={answers.nome}
          onChange={(e) => onChange("nome", e.target.value)}
          onBlur={() => onBlur("nome")}
          aria-required="true"
          aria-invalid={!!errors.nome}
          aria-describedby={describe("nome")}
          className={cn(fieldBase, errors.nome && fieldInvalid)}
        />
        <FieldError id="nome-erro" message={errors.nome} />
      </div>

      <div>
        <FieldLabel htmlFor="telefone">Telefone / WhatsApp</FieldLabel>
        <Input
          id="telefone"
          name="telefone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="(83) 9 9999-9999"
          maxLength={16}
          value={answers.telefone}
          onChange={(e) => onChange("telefone", maskPhone(e.target.value))}
          onBlur={() => onBlur("telefone")}
          aria-required="true"
          aria-invalid={!!errors.telefone}
          aria-describedby={describe("telefone")}
          className={cn(fieldBase, errors.telefone && fieldInvalid)}
        />
        <FieldError id="telefone-erro" message={errors.telefone} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4">
        <div>
          <FieldLabel htmlFor="uf">UF</FieldLabel>
          <Select
            value={answers.uf}
            onValueChange={(v) => onChange("uf", v)}
            onOpenChange={(open) => !open && onBlur("uf")}
          >
            <SelectTrigger
              id="uf"
              aria-required="true"
              aria-invalid={!!errors.uf}
              aria-describedby={describe("uf")}
              className={cn(
                fieldBase,
                "focus:border-navy-600 focus:ring-4 focus:ring-navy-600/10 focus:ring-offset-0 data-[placeholder]:text-navy-300 [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-navy-500 [&>svg]:opacity-100",
                errors.uf && fieldInvalid,
              )}
            >
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent className="max-h-72 rounded-xl">
              {UFS.map((uf) => (
                <SelectItem key={uf} value={uf} className="py-2.5 text-base">
                  {uf}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError id="uf-erro" message={errors.uf} />
        </div>

        <div>
          <FieldLabel htmlFor="cidade">Cidade</FieldLabel>
          <Input
            id="cidade"
            name="cidade"
            autoComplete="address-level2"
            placeholder="Sua cidade"
            maxLength={60}
            value={answers.cidade}
            onChange={(e) => onChange("cidade", e.target.value)}
            onBlur={() => onBlur("cidade")}
            aria-required="true"
            aria-invalid={!!errors.cidade}
            aria-describedby={describe("cidade")}
            className={cn(fieldBase, errors.cidade && fieldInvalid)}
          />
          <FieldError id="cidade-erro" message={errors.cidade} />
        </div>
      </div>
    </div>
  );
}
