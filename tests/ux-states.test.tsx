import React from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act, cleanup } from "@testing-library/react";
import Preloader from "@/components/ui/Preloader";
import { EmptyState } from "@/components/ui/EmptyState";
import { ToastProvider, useToast } from "@/components/ui/ToastProvider";
import {
  ProjectsSkeleton,
  SkillsSkeleton,
  CertificationsSkeleton,
  EducationSkeleton,
  AdminSkeleton,
} from "@/components/ui/Skeleton";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function ToastTrigger() {
  const { showToast } = useToast();
  return (
    <button type="button" onClick={() => showToast("Synced to Firestore", "success")}>
      Fire Toast
    </button>
  );
}

describe("Preloader & Complete UX States", () => {
  it("renders luxury EZHILARASAN silk split-curtain preloader without Skip Intro or rhythm bars", () => {
    vi.useFakeTimers();
    render(<Preloader />);

    const dialog = screen.getByRole("dialog", { name: "Loading Ezhilarasan portfolio" });
    expect(dialog.getAttribute("data-preloader-state")).toBe("loading");
    expect(screen.getByText("EZHILARASAN")).toBeDefined();
    expect(screen.getByText("</>")).toBeDefined();
    expect(screen.getByText("LOADING PORTFOLIO")).toBeDefined();
    expect(screen.getByRole("progressbar", { name: "Portfolio loading progress" })).toBeDefined();
    expect(dialog.querySelector('[data-curtain="left"]')).toBeTruthy();
    expect(dialog.querySelector('[data-curtain="right"]')).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Skip Intro/i })).toBeNull();
  });

  it("opens curtains smoothly after load readiness and unmounts cleanly", () => {
    vi.useFakeTimers();
    render(<Preloader />);
    expect(screen.getByRole("dialog")).toBeDefined();

    // Advance past asset fallback + rAF progression -> opening -> fading -> done
    for (let i = 0; i < 6; i++) {
      act(() => {
        vi.advanceTimersByTime(900);
      });
    }
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("displays and dismisses Toast notifications cleanly", () => {
    render(
      <ToastProvider>
        <ToastTrigger />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Fire Toast" }));
    expect(screen.getByText("Synced to Firestore")).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "Dismiss notification" }));
    expect(screen.queryByText("Synced to Firestore")).toBeNull();
  });

  it("renders EmptyState and invokes reset callback", () => {
    const onReset = vi.fn();
    render(
      <EmptyState
        title="No Matching Projects"
        description="Try resetting filters."
        actionLabel="Reset Project Filters"
        onAction={onReset}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "Reset Project Filters" }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it("renders accessible status skeletons across core routes", () => {
    const components = [
      <ProjectsSkeleton key="p" />,
      <SkillsSkeleton key="s" />,
      <CertificationsSkeleton key="c" />,
      <EducationSkeleton key="e" />,
      <AdminSkeleton key="a" />,
    ];
    for (const comp of components) {
      const { unmount } = render(comp);
      const status = screen.getByRole("status");
      expect(status.getAttribute("aria-busy")).toBe("true");
      unmount();
    }
  });
});
