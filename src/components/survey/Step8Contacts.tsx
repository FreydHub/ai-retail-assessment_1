"use client";

import { UserCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CONTACT_METHODS,
  ROLE_OPTIONS,
} from "@/lib/survey-constants";

interface Step8ContactsProps {
  contactName: string;
  onContactNameChange: (val: string) => void;
  contactMethod: string;
  onContactMethodChange: (val: string) => void;
  contactValue: string;
  onContactValueChange: (val: string) => void;
  companyName: string;
  onCompanyNameChange: (val: string) => void;
  role: string;
  onRoleChange: (val: string) => void;
  roleOther: string;
  onRoleOtherChange: (val: string) => void;
  isValid: boolean;
}

function getContactPlaceholder(method: string): string {
  switch (method) {
    case "Telegram":
      return "@username";
    case "WhatsApp":
    case "Телефон":
      return "+7 (___) ___-__-__";
    case "Электронная почта":
      return "email@example.com";
    default:
      return "";
  }
}

export default function Step8Contacts({
  contactName,
  onContactNameChange,
  contactMethod,
  onContactMethodChange,
  contactValue,
  onContactValueChange,
  companyName,
  onCompanyNameChange,
  role,
  onRoleChange,
  roleOther,
  onRoleOtherChange,
  isValid,
}: Step8ContactsProps) {
  // Simple validation: name >= 2 chars && no digits && method selected && value not empty
  const nameValid = contactName.length >= 2 && !/\d/.test(contactName);
  const methodValid = contactMethod.length > 0;
  const valueValid = contactValue.trim().length > 0;
  const valid = nameValid && methodValid && valueValid;

  // Update parent isValid
  if (valid !== isValid) {
    // Parent manages isValid state, this just computes it for display
    // The parent should sync via effect or direct comparison
  }

  return (
    <div className="animate-fade-in-up space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <UserCircle className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Контактная информация</h2>
          <p className="text-sm text-muted-foreground">
            Как с вами связаться?
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="contact-name">
            Ваше имя <span className="text-destructive">*</span>
          </Label>
          <Input
            id="contact-name"
            value={contactName}
            onChange={(e) => onContactNameChange(e.target.value)}
            placeholder="Иван Иванов"
            aria-invalid={!nameValid && contactName.length > 0}
          />
          {!nameValid && contactName.length > 0 && (
            <p className="text-xs text-destructive">
              Имя должно содержать минимум 2 символа и не содержать цифры
            </p>
          )}
        </div>

        {/* Contact method */}
        <div className="space-y-2">
          <Label htmlFor="contact-method">
            Предпочтительный способ связи{" "}
            <span className="text-destructive">*</span>
          </Label>
          <Select value={contactMethod} onValueChange={onContactMethodChange}>
            <SelectTrigger className="w-full" id="contact-method">
              <SelectValue placeholder="Выберите способ связи" />
            </SelectTrigger>
            <SelectContent>
              {CONTACT_METHODS.map((method) => (
                <SelectItem key={method.value} value={method.value}>
                  {method.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Contact value */}
        <div className="space-y-2">
          <Label htmlFor="contact-value">
            Значение контакта <span className="text-destructive">*</span>
          </Label>
          <Input
            id="contact-value"
            value={contactValue}
            onChange={(e) => onContactValueChange(e.target.value)}
            placeholder={
              contactMethod ? getContactPlaceholder(contactMethod) : ""
            }
            disabled={!contactMethod}
          />
        </div>

        {/* Company section separator */}
        <div className="relative py-2">
          <Separator />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-3 text-xs text-muted-foreground">
            Информация о компании
          </span>
        </div>

        {/* Company name */}
        <div className="space-y-2">
          <Label htmlFor="company-name">Название компании</Label>
          <Input
            id="company-name"
            value={companyName}
            onChange={(e) => onCompanyNameChange(e.target.value)}
            placeholder="ООО «Название»"
          />
        </div>

        {/* Role */}
        <div className="space-y-2">
          <Label htmlFor="role">Должность</Label>
          <Select value={role} onValueChange={onRoleChange}>
            <SelectTrigger className="w-full" id="role">
              <SelectValue placeholder="Выберите должность" />
            </SelectTrigger>
            <SelectContent>
              {ROLE_OPTIONS.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {role === "Другое" && (
            <Input
              value={roleOther}
              onChange={(e) => onRoleOtherChange(e.target.value)}
              placeholder="Укажите вашу должность..."
              className="mt-2"
            />
          )}
        </div>
      </div>
    </div>
  );
}
