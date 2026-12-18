import * as z from "zod"

export const NewUserValidator = z.object({
    firstName: z.string().min(3,"El nombre debe tener al menos 3 caracteres"),
    lastName: z.string().min(3,"El nombre debe tener al menos 3 caracteres"),
    phoneNumber: z.string().min(0,).max(9,"El número de teléfono debe tener al menos 9 caracteres"),
    address:z.string().min(10,"La direccion debe incluir calle, numero y piso"),
    email: z.email("El correo debe seguir el formato example@example.com"),
    password:z.string().min(6,"La contraseña debe tener mínimo 6 caracteres"),
    weeklyHours:z.int().min(0,"La cantidad de horas semanales no debe ser negativa").max(40,"El límite anual de horas semanales es de 40"),
    maxExtraHours:z.int().min(0,"La cantidad anual de horas extra no debe ser negativa").max(80,"El límite de horas extra anuales es de 80"),
    isActive:z.boolean().default(true),
    changePassword:z.boolean().default(true)
})