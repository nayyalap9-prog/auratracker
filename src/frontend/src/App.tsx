import { Layout } from "@/components/Layout";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useAuth } from "@/hooks/use-auth";
import LoginPage from "@/pages/LoginPage";
import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { RouterProvider } from "@tanstack/react-router";
import { Suspense, lazy, useState } from "react";

// Lazy-load pages so bundle stays lean
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const ExpensesPage = lazy(() => import("@/pages/ExpenseListPage"));
const ExpenseDetailPage = lazy(() => import("@/pages/ExpenseDetailPage"));
const BudgetsPage = lazy(() => import("@/pages/BudgetsPage"));
const SettingsPage = lazy(() => import("@/pages/SettingsPage"));

// ─── Auth Guard Wrapper ───────────────────────────────────────────────────────

function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isInitializing } = useAuth();
  const [search, setSearch] = useState("");

  if (isInitializing) {
    return <LoadingSpinner fullScreen />;
  }

  if (!isAuthenticated) {
    throw redirect({ to: "/login" });
  }

  return (
    <Layout onSearch={setSearch} searchValue={search}>
      <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
    </Layout>
  );
}

function AuthRedirect() {
  const { isAuthenticated, isInitializing } = useAuth();
  if (isInitializing) return <LoadingSpinner fullScreen />;
  if (isAuthenticated) throw redirect({ to: "/dashboard" });
  return <LoginPage />;
}

// ─── Routes ───────────────────────────────────────────────────────────────────

const rootRoute = createRootRoute();

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard" });
  },
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: AuthRedirect,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <ProtectedLayout>
      <DashboardPage />
    </ProtectedLayout>
  ),
});

const expensesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/expenses",
  component: () => (
    <ProtectedLayout>
      <ExpensesPage />
    </ProtectedLayout>
  ),
});

const expenseDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/expenses/$id",
  component: () => (
    <ProtectedLayout>
      <ExpenseDetailPage />
    </ProtectedLayout>
  ),
});

const budgetsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/budgets",
  component: () => (
    <ProtectedLayout>
      <BudgetsPage />
    </ProtectedLayout>
  ),
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: () => (
    <ProtectedLayout>
      <SettingsPage />
    </ProtectedLayout>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  dashboardRoute,
  expensesRoute,
  expenseDetailRoute,
  budgetsRoute,
  settingsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
