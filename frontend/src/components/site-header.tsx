import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { MenuIcon } from "lucide-react";

import { userQueryOptions } from "@/lib/api";

import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: user } = useQuery(userQueryOptions());
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-destructive/95 text-primary-foreground backdrop-blur supports-backdrop-filter:bg-destructive/90">
      <div className="container mx-auto flex items-center justify-between gap-4 p-4">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-2xl font-bold">
            BetterNews
          </Link>
          <nav className="hidden items-center space-x-4 md:flex">
            <Link
              to={"/"}
              search={{ sortBy: "recent", order: "desc" }}
              className="hover:underline"
            >
              new
            </Link>
            <Link
              className="hover:underline"
              to={"/"}
              search={{ sortBy: "points", order: "desc" }}
            >
              top
            </Link>
            <Link to="/submit" className="hover:underline">
              submit
            </Link>
          </nav>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <div className="hidden items-center gap-4 md:flex">
            {user ? (
              <>
                <span>{user}</span>
                <Button
                  nativeButton={false}
                  size="sm"
                  variant="secondary"
                  className="bg-secondary-foreground text-primary-foreground hover:bg-secondary-foreground/70"
                  render={<a href="api/auth/logout" aria-label="Log out" />}
                >
                  Log out
                </Button>
              </>
            ) : (
              <Button
                nativeButton={false}
                size="sm"
                variant="secondary"
                className="bg-secondary-foreground text-primary-foreground hover:bg-secondary-foreground/70"
                render={<Link to="/login" />}
              >
                Log in
              </Button>
            )}
          </div>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="secondary"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <MenuIcon className="size-6" />
            </SheetTrigger>
            <SheetContent className="mb-2">
              <SheetHeader>
                <SheetTitle>BetterNews</SheetTitle>
                <SheetDescription className="sr-only">
                  Navigation
                </SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col space-y-4">
                <Link
                  onClick={() => setIsOpen(false)}
                  className="hover:underline"
                  to={"/"}
                  search={{ sortBy: "recent", order: "desc" }}
                >
                  new
                </Link>
                <Link
                  onClick={() => setIsOpen(false)}
                  className="hover:underline"
                  to={"/"}
                  search={{ sortBy: "points", order: "desc" }}
                >
                  top
                </Link>
                <Link
                  onClick={() => setIsOpen(false)}
                  className="hover:underline"
                  to="/submit"
                >
                  submit
                </Link>
                {user ? (
                  <>
                    <span>user: {user}</span>
                    <Button
                      nativeButton={false}
                      size="sm"
                      variant="secondary"
                      className="bg-secondary-foreground text-primary-foreground hover:bg-secondary-foreground/70"
                      render={<a href="api/auth/logout" aria-label="Log out" />}
                    >
                      Log out
                    </Button>
                  </>
                ) : (
                  <Button
                    nativeButton={false}
                    size="sm"
                    variant="secondary"
                    className="bg-secondary-foreground text-primary-foreground hover:bg-secondary-foreground/70"
                    render={
                      <Link
                        onClick={() => setIsOpen(false)}
                        to="/login"
                      />
                    }
                  >
                    Log in
                  </Button>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}