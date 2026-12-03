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
  "h-12 rounded-xl border-white/15 bg-white/[0.04] px-3.5 text-base text-white shadow-none transition-[border-color,box-shadow] placeholder:text-white/35 hover:border-white/35 focus-visible:border-sun focus-visible:ring-2 focus-visible:ring-sun/25 focus-visible:ring-offset-0 md:text-base";
const fieldInvalid = "border-destructive/70 hover:border-destructive focus-visible:border-destructive focus-visible:ring-destructive/10";

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <Label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-semibold text-white/90">
      {children}
    </Label>
  );
}

export function ContactFields({ answers, errors, onChange, onBlur }: ContactFieldsProps) {
  const describe = (f: ContactField) => (errors[f] ? `${f}-erro` : undefined);

  return (
    <div className="space-y-4">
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-3">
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
                "focus:border-sun focus:ring-2 focus:ring-sun/25 focus:ring-offset-0 data-[placeholder]:text-white/35 [&>svg]:text-white/60 [&>svg]:opacity-100",
                errors.uf && fieldInvalid,
              )}
            >
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent className="max-h-72 rounded-lg border-white/10 bg-[#072a50] text-white">
              {UFS.map((uf) => (
                <SelectItem key={uf} value={uf} className="rounded-md py-2 text-[15px] focus:bg-sun/20 focus:text-white">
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
