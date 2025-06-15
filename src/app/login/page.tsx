
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SiteHeader } from '@/components/SiteHeader';
import { useToast } from "@/hooks/use-toast";
import { Loader2, LogIn, ArrowLeft } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email({ message: "Por favor, ingresa un correo electrónico válido." }),
  password: z.string().min(1, { message: "Por favor, ingresa tu contraseña." }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      toast({
        title: "¡Inicio de Sesión Exitoso!",
        description: "Bienvenido/a de nuevo. Serás redirigido al menú principal.",
        className: "bg-green-500 text-white",
      });
      router.push('/'); 
    } catch (error: any) {
      console.error("Error detallado en el inicio de sesión:", error); 
      let errorMessage = "Error al iniciar sesión. Revisa la consola para más detalles.";
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        errorMessage = "Correo electrónico o contraseña incorrectos.";
      } else if (error.code === 'auth/api-key-not-valid' || error.code === 'auth/configuration-not-found') {
         errorMessage = "Error de configuración de Firebase. Por favor, asegúrate de que las variables de entorno (API key, etc.) estén correctamente configuradas en tu archivo .env y que el servidor de desarrollo haya sido reiniciado.";
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = "Error de red. Por favor, verifica tu conexión a internet e inténtalo de nuevo.";
      } else {
         errorMessage = `Error al iniciar sesión (${error.code || 'desconocido'}). Por favor, verifica los datos, tu conexión y la configuración de Firebase. Revisa la consola del navegador para más detalles.`;
      }
      
      toast({
        title: "Error al Iniciar Sesión",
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
            <LogIn className="h-12 w-12 mx-auto text-primary mb-3" />
            <CardTitle className="font-headline text-3xl text-primary">Iniciar sesión</CardTitle>
            <CardDescription>Accede a tu cuenta de Kichwa Kuntur.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input id="email" type="email" {...register("email")} placeholder="tu@correo.com" />
                {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input id="password" type="password" {...register("password")} placeholder="••••••••" />
                {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
              </div>
              <div className="flex flex-col space-y-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => router.back()}
                  className="w-full text-lg p-3"
                  disabled={isLoading}
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Volver
                </Button>
                <Button type="submit" className="w-full text-lg p-3" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Ingresar"}
                </Button>
              </div>
            </form>
            <div className="text-center">
              <Button variant="link" asChild className="p-0 h-auto text-sm">
                <Link href="/forgot-password">¿Olvidaste tu contraseña?</Link> 
              </Button>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center">
            <p className="text-sm">
              ¿No tienes una cuenta?{' '}
              <Button variant="link" asChild className="p-0 h-auto">
                <Link href="/signup">Regístrate aquí</Link>
              </Button>
            </p>
          </CardFooter>
        </Card>
      </main>
    </>
  );
}
