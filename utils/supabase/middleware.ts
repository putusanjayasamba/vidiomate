import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Dapatkan user yang sedang login
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const url = request.nextUrl.clone();
  const path = url.pathname;

  // Helper to create a redirect response that preserves updated session cookies
  const redirectResponse = (newUrl: string | URL) => {
    const response = NextResponse.redirect(newUrl);
    supabaseResponse.cookies.getAll().forEach((cookie) => {
      response.cookies.set(cookie.name, cookie.value, {
        path: cookie.path || '/',
        domain: cookie.domain,
        maxAge: cookie.maxAge,
        expires: cookie.expires,
        secure: cookie.secure,
        httpOnly: cookie.httpOnly,
        sameSite: cookie.sameSite,
      });
    });
    return response;
  };

  // Proteksi Route
  const isAuthRoute = path.startsWith('/login') || path.startsWith('/register');
  
  // Rute khusus admin
  const isAdminRoute = 
    path.startsWith('/dashboard') || 
    path.startsWith('/clients') || 
    path.startsWith('/new') || 
    path.startsWith('/edit') || 
    path.startsWith('/calendar') || 
    path.startsWith('/settings');

  // Rute khusus client
  const isClientRoute = path.startsWith('/client-dashboard');

  if (!user && (isAdminRoute || isClientRoute)) {
    // Jika belum login dan mencoba akses protected route
    console.log(`[Middleware] Unauthenticated user accessing protected route ${path}. Redirecting to /login`);
    url.pathname = '/login';
    return redirectResponse(url);
  }

  console.log(`[Middleware] Request Path: ${path} | User: ${user?.email || 'Not logged in'}`);

  if (user) {
    // Ambil role dari tabel profiles
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profileError) {
      console.error(`[Middleware] Database error fetching profile for ${user.email}:`, profileError);
    }

    const role = profile?.role || 'user'; // default fallback ke 'user'
    console.log(`[Middleware] User: ${user.email} | Profile Role from DB: ${profile?.role} | Computed Role: ${role}`);

    // Jika user sudah login, hindari mengakses halaman login/register
    if (isAuthRoute) {
      url.pathname = role === 'admin' ? '/dashboard' : '/client-dashboard';
      console.log(`[Middleware] Authenticated user ${user.email} (role: ${role}) accessed auth route ${path}. Redirecting to ${url.pathname}`);
      return redirectResponse(url);
    }

    // Role-based Access Control (RBAC)
    if (role === 'admin' && isClientRoute) {
      // Admin mencoba akses client dashboard -> arahkan ke admin dashboard
      url.pathname = '/dashboard';
      console.log(`[Middleware] Admin ${user.email} accessed client route ${path}. Redirecting to /dashboard`);
      return redirectResponse(url);
    }

    if (role === 'user' && isAdminRoute) {
      // User mencoba akses admin route -> arahkan ke client dashboard
      url.pathname = '/client-dashboard';
      console.log(`[Middleware] User ${user.email} (role: user) accessed admin route ${path}. Redirecting to /client-dashboard`);
      return redirectResponse(url);
    }
  }

  return supabaseResponse;
}
