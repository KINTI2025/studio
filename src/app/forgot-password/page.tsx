
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SiteHeader } from '@/components/SiteHeader';
import { useToast } from "@/hooks/use-toast";
import { Loader2, Mail, ArrowLeft } from 'lucide-react';

const forgotPasswordSchema = z.object({
  email: z.string().email({ message: "Por favor, ingresa un correo electrónico válido." }),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit: SubmitHandler<ForgotPasswordFormValues> = async (data) => {
    setIsLoading(true);
    setEmailSent(false);
    try {
      await sendPasswordResetEmail(auth, data.email);
      setEmailSent(true);
      toast({
        title: "Correo Enviado",
        description: "Si existe una cuenta con ese correo, recibirás un enlace para restablecer tu contraseña. Revisa también tu carpeta de spam.",
        className: "bg-green-500 text-white",
      });
    } catch (error: any) {
      console.error("Error al enviar correo de recuperación:", error);
      let errorMessage = "Ocurrió un error. Inténtalo de nuevo.";
      // Firebase puede no devolver errores específicos por razones de seguridad (para no revelar si un email existe o no)
      // Pero podemos manejar errores genéricos.
      if (error.code === 'auth/invalid-email') {
        errorMessage = "El correo electrónico proporcionado no es válido.";
      } else if (error.code === 'auth/user-not-found') {
        // Aunque Firebase no siempre devuelve este error, si lo hace, usamos el mismo mensaje que el de éxito para no revelar info.
         errorMessage = "Si existe una cuenta con ese correo, recibirás un enlace para restablecer tu contraseña. Revisa también tu carpeta de spam.";
      } else if (error.code === 'auth/missing-email') {
         errorMessage = "Por favor, ingresa un correo electrónico.";
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = "Error de red. Por favor, verifica tu conexión a internet e inténtalo de nuevo.";
      }
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col items-center justify-center">
        <Card className="w-full max-w-md shadow-xl rounded-xl">
          <CardHeader className="text-center">
            <Mail className="h-12 w-12 mx-auto text-primary mb-3" />
            <CardTitle className="font-headline text-3xl text-primary">Recuperar contraseña</CardTitle>
            <CardDescription>
              {emailSent 
                ? "Revisa tu bandeja de entrada (y spam) para el enlace de recuperación."
                : "Ingresa tu correo para recibir un enlace de recuperación de contraseña."
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!emailSent ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <Input id="email" type="email" {...register("email")} placeholder="tu@correo.com" />
                  {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
                </div>
                <div className="flex flex-col space-y-3">
                   <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => router.push('/login')} 
                    className="w-full text-lg p-3"
                    disabled={isLoading}
                  >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Volver a Inicio de Sesión
                  </Button>
                  <Button type="submit" className="w-full text-lg p-3" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Enviar correo de recuperación"}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="text-center space-y-4">
                <p>Si la dirección de correo electrónico que ingresaste está asociada con una cuenta, te hemos enviado un correo con instrucciones para restablecer tu contraseña.</p>
                <Button onClick={() => router.push('/login')} className="w-full text-lg p-3">
                  Volver a Inicio de Sesión
                </Button>
              </div>
            )}
          </CardContent>
          {!emailSent && (
            <CardFooter className="flex justify-center">
                <Button variant="link" asChild className="p-0 h-auto text-sm">
                    <Link href="/signup">Crear nueva cuenta</Link>
                </Button>
            </CardFooter>
          )}
        </Card>
      </main>
    </>
  );
}
