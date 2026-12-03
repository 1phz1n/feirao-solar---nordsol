import { useEffect, useState, type FormEvent } from "react";

import { ContactFields } from "@/components/feirao/ContactFields";
import { FormShell } from "@/components/feirao/FormShell";
import { Landing } from "@/components/feirao/Landing";
import { OptionGroup } from "@/components/feirao/OptionGroup";
import { FieldError, LgpdNotice, StepActions, StepTitle } from "@/components/feirao/StepParts";
import { StepProgress } from "@/components/feirao/StepProgress";
import { SuccessScreen } from "@/components/feirao/SuccessScreen";
import {
  BILL_OPTIONS,
  EMPTY_ANSWERS,
  ROOF_OPTIONS,
  validateContact,
  validateContactField,
  type ContactErrors,
  type ContactField,
  type FormAnswers,
} from "@/lib/form";

type View = "landing" | "form" | "success";

const Index = () => {
  const [view, setView] = useState<View>("landing");
  const [step, setStep] = useState(0); // 0 = Fatura, 1 = Projeto, 2 = Contato
  const [answers, setAnswers] = useState<FormAnswers>(EMPTY_ANSWERS);
  const [choiceError, setChoiceError] = useState(false);
  const [contactErrors, setContactErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});

  // Cada nova tela começa do topo
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view, step]);

  const update = (field: keyof FormAnswers, value: string) => {
    const next = { ...answers, [field]: value };
    setAnswers(next);
    if (field === "fatura" || field === "telhado") setChoiceError(false);
    // após o primeiro erro de um campo, revalida enquanto digita
    if (touched[field as ContactField] || contactErrors[field as ContactField]) {
      setContactErrors((prev) => ({ ...prev, [field]: validateContactField(field as ContactField, next) }));
    }
  };

  const blurField = (field: ContactField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const filled = field === "uf" ? !!answers.uf : answers[field].trim() !== "";
    if (filled || contactErrors[field]) {
      setContactErrors((prev) => ({ ...prev, [field]: validateContactField(field, answers) }));
    }
  };

  const goBack = () => {
    setChoiceError(false);
    if (step === 0) setView("landing");
    else setStep(step - 1);
  };

  const goNext = () => {
    const value = step === 0 ? answers.fatura : answers.telhado;
    if (!value) {
      setChoiceError(true);
      return;
    }
    setChoiceError(false);
    setStep(step + 1);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errors = validateContact(answers);
    setContactErrors(errors);
    setTouched({ nome: true, telefone: true, uf: true, cidade: true });
    const first = (Object.keys(errors) as ContactField[])[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    // Conclusão local: nenhum dado é enviado a servidores.
    setView("success");
  };

  if (view === "landing") {
    return <Landing onStart={() => setView("form")} />;
  }

  if (view === "success") {
    return (
      <FormShell>
        <div className="animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
          <SuccessScreen />
        </div>
      </FormShell>
    );
  }

  const contactReady = Object.keys(validateContact(answers)).length === 0;

  return (
    <FormShell>
      <StepProgress current={step} />

      <div key={step} className="animate-in fade-in-0 slide-in-from-right-3 duration-300">
        {step === 0 && (
          <section aria-labelledby="titulo-fatura">
            <StepTitle id="titulo-fatura">Informações da fatura</StepTitle>
            <p id="pergunta-fatura" className="sr-only">
              Valor médio da conta de luz
            </p>
            <OptionGroup
              options={BILL_OPTIONS}
              value={answers.fatura}
              onChange={(v) => update("fatura", v)}
              labelledBy="pergunta-fatura"
              describedBy={choiceError ? "fatura-erro" : undefined}
              invalid={choiceError}
            />
            <FieldError id="fatura-erro" message={choiceError ? "Selecione uma opção para continuar." : undefined} />
            <LgpdNotice />
            <StepActions onBack={goBack} onNext={goNext} nextLabel="Continuar" ready={!!answers.fatura} />
          </section>
        )}

        {step === 1 && (
          <section aria-labelledby="titulo-projeto">
            <StepTitle id="titulo-projeto">Informações do projeto</StepTitle>
            <p id="pergunta-telhado" className="mb-2.5 text-[15px] font-medium text-ink-soft">
              Tipo de telhado
            </p>
            <OptionGroup
              options={ROOF_OPTIONS}
              value={answers.telhado}
              onChange={(v) => update("telhado", v)}
              labelledBy="pergunta-telhado"
              describedBy={choiceError ? "telhado-erro" : undefined}
              invalid={choiceError}
            />
            <FieldError id="telhado-erro" message={choiceError ? "Selecione o tipo de telhado para continuar." : undefined} />
            <LgpdNotice />
            <StepActions onBack={goBack} onNext={goNext} nextLabel="Continuar" ready={!!answers.telhado} />
          </section>
        )}

        {step === 2 && (
          <form onSubmit={submit} noValidate aria-labelledby="titulo-contato">
            <StepTitle id="titulo-contato">Informações de contato</StepTitle>
            <p className="-mt-3 mb-5 text-center text-[13px] text-ink-mute">Todos os campos são obrigatórios.</p>
            <ContactFields answers={answers} errors={contactErrors} onChange={update} onBlur={blurField} />
            <LgpdNotice />
            <StepActions onBack={goBack} nextLabel="Enviar agora" nextType="submit" ready={contactReady} />
          </form>
        )}
      </div>
    </FormShell>
  );
};

export default Index;
