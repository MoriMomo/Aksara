"use client";

import { Component, type ReactNode } from "react";
import Image from "next/image";
import { AlertCircle } from "lucide-react";

type Props = {
  fallbackSrc: string;
  fallbackAlt: string;
  fallbackMessage: string;
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export class WebGLBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("WebGLBoundary caught 3D render error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-charcoal/8 bg-sand">
          <Image
            src={this.props.fallbackSrc}
            alt={this.props.fallbackAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover mix-blend-multiply"
          />
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-[8px] border border-charcoal/10 bg-bone/95 px-4 py-3 text-sm text-charcoal backdrop-blur-sm">
            <AlertCircle
              size={18}
              strokeWidth={1.5}
              className="shrink-0 text-clay"
            />
            <span>{this.props.fallbackMessage}</span>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
