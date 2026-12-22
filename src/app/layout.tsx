import type { Metadata } from "next";
import Script from "next/script";
import React from "react";
import { AuthProvider } from "../components/auth-context";
import { ThemeProvider } from "../components/theme-provider";
import "../styles/globals.css";

export const metadata: Metadata = {
	title: "Valt OmniAgent UI Design System",
	description: "AI-powered lead reactivation platform UI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	// Add suppressHydrationWarning on body to safely ignore extension-injected attributes (e.g. Grammarly)
	// and keep markup stable between server & client.
	return (
		<html lang="en" suppressHydrationWarning>
			<body suppressHydrationWarning className="antialiased">
				<ThemeProvider defaultTheme="light" storageKey="valt-ui-theme">
					<AuthProvider>
						{children}
					</AuthProvider>
				</ThemeProvider>
				{/* Valt, Valtara's chat assistant (replaces the GHL widget, terminated Dec 2026) */}
				<Script
					id="valt-assistant"
					src="https://valtara.ai/assistant/valt.js"
					data-site="omni"
					strategy="afterInteractive"
				/>
			</body>
		</html>
	);
}
