
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth, db } from '@/lib/firebase'; // Import db
import { doc, setDoc } from "firebase/firestore"; // Import Firestore functions
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SiteHeader } from '@/components/SiteHeader';
import { useToast } from "@/hooks/use-toast";
import { Loader2, UserPlus, ArrowLeft } from 'lucide-react';

const signupSchema = z.object({
  username: z.string().min(3, { message: "El usuario debe tener al menos 3 caracteres." }),
  email: z.string().email({ message: "Por favor, ingresa un correo electrónico válido." }),
  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres." }),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit: SubmitHandler<SignupFormValues> = async (data) => {
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      
      if (userCredential.user) {
        // Actualizar perfil de Firebase Auth con el displayName (username)
        await updateProfile(userCredential.user, {
          displayName: data.username,
        });

        // Guardar información adicional del usuario en Firestore
        try {
          await setDoc(doc(db, "users", userCredential.user.uid), {
            username: data.username,
            email: data.email,
            uid: userCredential.user.uid,
            createdAt: new Date().toISOString(),
          });
        } catch (firestoreError: any) {
          console.error("Error al guardar datos en Firestore:", firestoreError);
          toast({
            title: "Error de Perfil",
            description: `Tu cuenta fue creada, pero hubo un problema al guardar tus datos de perfil en la base de datos: ${firestoreError.message}. Por favor, contacta soporte si el problema persiste.`,
            variant: "destructive",
          });
          // El usuario ya está autenticado, así que aún lo redirigimos pero con una advertencia.
          router.push('/');
          return; // Salir para no mostrar el toast de éxito completo si Firestore falló.
        }
      }

      toast({
        title: "¡Cuenta Creada Exitosamente!",
        description: "Serás redirigido al menú principal.",
        className: "bg-green-500 text-white",
      });
      router.push('/'); 
    } catch (error: any) {
      console.error("Error detallado en el registro:", error); 
      let errorMessage = "Ocurrió un error al crear la cuenta. Revisa la consola para más detalles.";
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = "Este correo electrónico ya está en uso. Intenta iniciar sesión.";
      } else if (error.code === 'auth/api-key-not-valid' || error.code === 'auth/configuration-not-found') {
        errorMessage = "Error de configuración de Firebase. Por favor, asegúrate de que las variables de entorno (API key, etc.) estén correctamente configuradas en tu archivo .env y que el servidor de desarrollo haya sido reiniciado.";
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = "Error de red. Por favor, verifica tu conexión a internet e inténtalo de nuevo.";
      } else {
        errorMessage = `Error al crear la cuenta (${error.code || 'desconocido'}). Por favor, verifica los datos, tu conexión y la configuración de Firebase. Revisa la consola del navegador para más detalles.`;
      }
      
      toast({
        title: "Error en el Registro",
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
            <UserPlus className="h-12 w-12 mx-auto text-primary mb-3" />
            <CardTitle className="font-headline text-3xl text-primary">Crear nueva cuenta</CardTitle>
            <CardDescription>Únete a Kichwa Kuntur para guardar tu progreso.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username">Usuario</Label>
                <Input id="username" type="text" {...register("username")} placeholder="Tu nombre de usuario" />
                {errors.username && <p className="text-sm text-red-600">{errors.username.message}</p>}
              </div>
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
                  {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Registrarse"}
                </Button>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center">
            <p className="text-sm">
              ¿Ya tienes una cuenta?{' '}
              <Button variant="link" asChild className="p-0 h-auto">
                 <Link href="/login">Inicia Sesión</Link>
              </Button>
            </p>
          </CardFooter>
        </Card>
      </main>
    </>
  );
}
