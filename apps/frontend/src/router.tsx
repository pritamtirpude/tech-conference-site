import ErrorComponent from "#/components/ErrorComponent";
import Loader from "#/components/Loader";
import NotFoundComponent from "#/components/NotFoundComponent";
import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { getContext } from "./integrations/tanstack-query/root-provider";

export function getRouter() {
  const context = getContext();

  const router = createTanStackRouter({
    routeTree,
    context,
    scrollRestoration: true,
    defaultPreload: "intent",
    // Query's staleTime decides when data is refetched, so let the router
    // defer to it instead of re-running loaders on every preload.
    defaultPreloadStaleTime: 30 * 1000,
    defaultPendingComponent: Loader,
    defaultErrorComponent: ErrorComponent,
    defaultNotFoundComponent: NotFoundComponent,
  });

  setupRouterSsrQueryIntegration({ router, queryClient: context.queryClient });

  return router;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
